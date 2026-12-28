import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";

/* Nothing may leave its box. Every preview is made as big as its playground goes, then narrowed to a phone's
   width, big and at its normal size. What pokes out on purpose at full width is left alone. */

const map = readFileSync(new URL("../dist/sitemap.xml", import.meta.url), "utf8");
const counts = new Map<string, number>();
for (const [, group] of map.matchAll(/<loc>https?:\/\/[^/]+\/([a-z0-9-]+)\/[a-z0-9-]+\/?<\/loc>/g)) counts.set(group, (counts.get(group) ?? 0) + 1);
const PART = 6;

/** Every visible word, picture and painted box in the flow, with how far it reaches past a painted box round it. */
function pokesOut(bar: Element): Record<string, number> {
  const stage = bar.previousElementSibling!.querySelector(".\\@container")!;
  const out: Record<string, number> = {};
  const painted = (c: CSSStyleDeclaration) => c.backgroundColor !== "rgba(0, 0, 0, 0)" || parseFloat(c.borderLeftWidth) > 0 || c.backgroundImage !== "none";
  const range = document.createRange();
  let at = 0;
  for (const e of Array.from(stage.querySelectorAll("*"))) {
    at++;
    if ((e.closest("svg") && e.tagName !== "svg") || e.closest(".sr-only, thead, [aria-roledescription=carousel]")) continue;
    const cs = getComputedStyle(e);
    if (cs.visibility === "hidden" || cs.opacity === "0" || cs.display === "none" || cs.display === "contents") continue;
    const words = Array.from(e.childNodes).filter((n) => n.nodeType === 3 && n.textContent?.trim());
    if (words.length && cs.overflowX !== "visible") continue;
    const boxes = words.map((n) => { range.selectNodeContents(n); return range.getBoundingClientRect(); });
    if (painted(cs) || /^(svg|img|input|textarea|canvas|video|button)$/i.test(e.tagName)) boxes.push(e.getBoundingClientRect());
    const seen = boxes.filter((b) => b.width > 2 && b.height > 2);
    if (!seen.length) continue;
    const left = Math.min(...seen.map((b) => b.left)), right = Math.max(...seen.map((b) => b.right));
    let loose = /absolute|fixed/.test(cs.position);
    for (let a: Element | null = e.parentElement; a && a !== stage.parentElement && !loose; a = a.parentElement) {
      const c = getComputedStyle(a);
      if (c.display === "contents" || c.display === "inline") continue;
      if (c.overflowX !== "visible" || c.overflowY !== "visible") break;
      const b = a.getBoundingClientRect();
      if (b.width > 2 && (painted(c) || a === stage)) {
        const far = Math.max(right - b.right, b.left - left);
        const key = `${at} <${e.tagName.toLowerCase()}> "${(e.textContent ?? "").trim().slice(0, 30)}"`;
        if (far > 2.5) out[key] = Math.max(out[key] ?? 0, Math.round(far));
      }
      loose = /absolute|fixed/.test(c.position);
    }
  }
  return out;
}

for (const [group, n] of counts) {
  for (let part = 0; part * PART < n; part++) {
    test(`nothing leaves its box: ${group} ${part + 1}`, async ({ browser }) => {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
      await page.goto(`/${group}`);
      const bars = page.locator('[role=group][aria-label$=" playground"]');
      await bars.first().waitFor({ state: "attached", timeout: 5000 }).catch(() => {});
      const wrong: string[] = [];
      for (const bar of (await bars.all()).slice(part * PART, part * PART + PART)) {
        const name = await bar.getAttribute("aria-label");
        await bar.scrollIntoViewIfNeeded();
        await page.waitForTimeout(500);
        const usual = await bar.evaluate(pokesOut);
        const look = async (state: string, width: string) => {
          await bar.evaluate((e, w) => { (e.previousElementSibling as HTMLElement).style.width = w; }, width);
          await page.waitForTimeout(150);
          for (const [what, far] of Object.entries(await bar.evaluate(pokesOut))) if (far > (usual[what] ?? 0) * 2.4 + 3) wrong.push(`${name}, ${state}: ${what} by ${far}px`);
        };
        await look("normal, 320px", "320px");
        await bar.getByRole("slider").first().press("End");
        await look("biggest, 320px", "320px");
        await look("biggest, full width", "");
      }
      await page.close();
      expect(wrong).toEqual([]);
    });
  }
}
