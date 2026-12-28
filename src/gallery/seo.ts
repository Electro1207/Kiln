import { useEffect } from "react";
import { categories } from "./registry";
import { KILN_SITE } from "./site";
import { href, type Route } from "./useRoute";

/* What a page is called in the tab, in search results and in link previews. scripts/prerender.mjs
   writes the same titles and descriptions into each page's static HTML, so keep the two in step. */

const total = categories.reduce((n, c) => n + c.entries.length, 0);
const SITE_TITLE = "Kiln: Free React Components for Tailwind CSS v4";
export const SITE_DESCRIPTION = `${total} free React components for Tailwind CSS v4 and Motion: animated, light and dark, keyboard-ready. npm package or copy-in with the shadcn CLI.`;

/* Titles stay within 60 characters, descriptions within 155. */
const firstFit = (options: string[]) => options.find((t) => t.length <= 60) ?? options[options.length - 1];
const clip = (text: string, extras: string[]) => {
  const full = extras.map((x) => `${text} ${x}`).find((t) => t.length <= 155);
  if (full) return full;
  if (text.length <= 155) return text;
  return `${text.slice(0, 154).replace(/\s+\S*$/, "").replace(/[,;:.]$/, "")}…`;
};

export function pageMeta(r: Route): { title: string; description: string } {
  switch (r.page) {
    case "overview":
      return { title: SITE_TITLE, description: SITE_DESCRIPTION };
    case "about":
      return { title: "About Kiln: a Free React Component Library", description: "Why Kiln exists, how it is built, and how to use it: npm package or copy-in components for React 19, Tailwind CSS v4 and Motion." };
    case "why":
      return { title: "Why Kiln: React Components That Push Back", description: "Try what sets Kiln apart: components that fit their box, not the screen, buttons that confirm, lists that stretch at the edge. Free, with no Pro tier." };
    case "whats-new":
      return { title: "What's New in Kiln | Changelog", description: "Every Kiln release, newest first: new components, new props, changes and fixes, for the npm package and the copy-in registry alike." };
    case "studio":
      return { title: "Theme Studio | Kiln", description: "Make a Kiln theme: set the colours for light and dark, watch every component update, and download the tokens.css." };
    case "privacy":
      return { title: "Privacy Policy | Kiln", description: "Kiln collects no personal information: no accounts, cookies, analytics or tracking." };
    case "terms":
      return { title: "Terms of Use | Kiln", description: "The terms for using the Kiln website, the npm package and the copy-in registry." };
    case "category": {
      const c = categories.find((x) => x.id === r.category);
      const e = c?.entries.find((x) => x.id === r.entry);
      if (c && e)
        return {
          title: c.id === "tokens"
            ? `${e.name}: Kiln Design Foundations`
            : firstFit([`${e.name}: React Component for Tailwind v4 | Kiln`, `${e.name}: React Tailwind Component | Kiln`, `${e.name}: React Component | Kiln`]),
          description: clip(e.summary, ["Free React component for Tailwind CSS v4.", "Free React component."]),
        };
      if (c)
        return {
          title: firstFit([`${c.name}: React Components for Tailwind v4 | Kiln`, `${c.name}: React Components | Kiln`]),
          description: clip(c.summary, [`${c.entries.length} free React components for Tailwind CSS v4.`, "Free React components."]),
        };
      return { title: "Not found | Kiln", description: SITE_DESCRIPTION };
    }
  }
}

function setMeta(selector: string, attr: string, value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Keeps the document's title, description, canonical address and preview tags on the page shown. */
export function usePageMeta(r: Route) {
  useEffect(() => {
    const { title, description } = pageMeta(r);
    const url = KILN_SITE + href(r);
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
  }, [r]);
}
