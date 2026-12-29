// Writes the documentation of every gallery entry from its source, so it can't drift from the code:
//   src/gallery/docs/<group>.json   what the Docs tab shows
//   docs/components/<group>.md      the same, to read on GitHub
// What it does comes from the component's own JSDoc, the props from its types and default values, how
// it works from the shared pieces it really uses. Run by `npm run build`; `npm run gen:docs` on its own.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { parseSync } from "vite";

const root = resolve(import.meta.dirname, "..");
const read = (f) => readFileSync(join(root, f), "utf8");

/* The gallery's own lists: groups, entries, accessibility notes. */
const groups = [...read("src/gallery/registry.ts").matchAll(/\{ id: "([^"]+)", name: "([^"]*)", summary: "((?:[^"\\]|\\.)*)", entries: \[([^\]]*)\] \}/g)]
  .map((m) => ({ id: m[1], name: m[2], summary: m[3], entries: [...m[4].matchAll(/"([^"]+)"/g)].map((x) => x[1]) }));
const entries = new Map();
for (const f of readdirSync(join(root, "src/gallery/demos")).filter((n) => n.endsWith(".tsx")))
  for (const m of read(`src/gallery/demos/${f}`).matchAll(/id: "([^"]+)",\s*name: "([^"]*)",\s*summary:\s*"((?:[^"\\]|\\.)*)",\s*files: \[([^\]]*)\]/g))
    entries.set(m[1], { id: m[1], name: m[2], summary: JSON.parse(`"${m[3]}"`), files: [...m[4].matchAll(/"([^"]+)"/g)].map((x) => x[1]) });
const a11y = {};
for (const f of readdirSync(join(root, "src/gallery/a11y-meta")).filter((n) => !["index.ts", "types.ts"].includes(n))) {
  const js = read(`src/gallery/a11y-meta/${f}`).replace(/^import type.*$/gm, "").replace(/export const (\w+): A11yMetaMap/g, "export const $1");
  for (const map of Object.values(await import(`data:text/javascript,${encodeURIComponent(js)}`))) Object.assign(a11y, map);
}

/* Props that mean the same everywhere, for the ones whose source has no comment. */
const COMMON = {
  value: "The value. Pass it to control the component.", defaultValue: "Where it starts when it keeps its own value.", onChange: "Called with the new value.",
  open: "Whether it is open.", defaultOpen: "Whether it starts open.", onOpenChange: "Called when it opens or closes.",
  size: "How big it is.", disabled: "Dimmed, and can't be used.", children: "What goes inside.", title: "Its heading.", description: "A line under the title.",
  label: "Visible label, and its name for screen readers.", loading: "Shows the spinner and keeps the width.", variant: "Which look to use.", tone: "Which meaning its colour carries.",
  height: "Height in pixels.", width: "Width in pixels.", locale: "Locale for dates and numbers.", checked: "Whether it is on.", defaultChecked: "Whether it starts on.", onCheckedChange: "Called when it turns on or off.",
  items: "What to show, in order.", options: "The choices.", placeholder: "Shown while it is empty.", hint: "Help text under the field.", error: "Error text; it replaces the hint.", href: "Where it goes.", onClick: "Called when it is pressed.",
  min: "Lowest value.", max: "Highest value.", step: "How far one step goes.", duration: "How long it takes.", delay: "How long it waits first.", format: "Turns a number into the text shown.", src: "Address of the file.", alt: "What the picture shows.", icon: "The icon.", leading: "Goes before the content.", trailing: "Goes after the content.", footer: "Goes at the bottom.", actions: "Buttons for this part.", id: "Its id.", name: "Its name.", "aria-label": "Its name for screen readers.",
  onSelect: "Called with what was picked.", onClose: "Called when it closes.", action: "The one thing to do next.", image: "The picture.", data: "The numbers to draw.", align: "Which edge it lines up with.", side: "Which side it opens on.", autoFocus: "Takes focus when it appears.",
};
/* How it works, for the few whose source gives nothing to go on. */
const HOW = {
  colorway: "It derives every token from the colours you pass and sets them on its own box, so everything inside follows.",
  "aspect-image": "The box holds the picture's shape from the start, so nothing moves when it arrives.",
  "skip-link": "It sits off screen until it has keyboard focus, then moves focus to the main content.",
  "visually-hidden": "It is clipped to one pixel: out of sight, still in the accessibility tree.",
  "button-group": "The strip only joins the corners and borders; each button keeps its own behaviour. The menu is Kiln's own dropdown.",
  link: "The underline is a background that grows from the left, so the text never moves.",
  "text-field": "It is a real `<input>` inside a drawn box, so forms, autofill and form libraries work unchanged.",
  "settings-section": "It is layout only: two columns when there is room, one when there isn't.",
  fieldset: "It is a real `<fieldset>` and `<legend>`, with the description and error tied to it for screen readers.",
  "context-menu": "A right-click opens the dropdown menu at the pointer.",
  menubar: "Each menu is Kiln's dropdown; the bar is one Tab stop and the arrow keys move along it.",
  "alert-dialog": "It is a Dialog that waits for your `onConfirm` promise, and closes only once it has worked.",
  badge: "It is one `<span>` coloured by tokens, so it costs nothing to use hundreds of them.",
  kbd: "It listens for the real key, and presses down with it.",
  "description-list": "It is a real `<dl>`, so terms and values stay paired for screen readers.",
  "bento-grid": "Tiles span columns with CSS grid and reflow by the width of the grid, not of the screen.",
  "cta-section": "It is layout and type only, coloured by tokens.",
  "team-grid": "A CSS grid of people; the links show on hover, on focus, and always on touch.",
  "faq-section": "The questions are Kiln's Accordion, beside a heading that stays put.",
  testimonials: "Quotes are dealt into columns of even height, the same in every browser.",
  "blog-list": "Each article is one link with its picture, so the whole card can be pressed.",
  changelog: "It renders data, and `parseChangelog` turns a CHANGELOG.md into that data.",
  "not-found": "It is layout and links only.",
  "powered-by-kiln": "It is one link that takes the colour of the text round it.",
};

/* One source file: its components, their JSDoc and props. */
const NATIVE = /(?:HTML\w*Attributes|HTMLMotionProps|ComponentProps\w*|SVGProps)/;
const SHARED = new Set(["accessibilityFeatures", "className", "labels", "icons", "ref", "style", "tableToggle"]);
const tidy = (doc) => doc.replace(/^\*+/, "").replace(/^\s*\*\s?/gm, "").replace(/```[\s\S]*?```/g, "").replace(/\s+/g, " ").trim();

function readComponents(file) {
  const src = read(file);
  const { program, comments } = parseSync(basename(file), src);
  const docs = comments.filter((c) => c.type === "Block" && c.value.startsWith("*"));
  const docBefore = (pos) => {
    const c = docs.filter((d) => d.end <= pos).pop();
    return c && /^\s*$/.test(src.slice(c.end, pos)) ? tidy(c.value) : "";
  };
  const types = new Map();
  const comps = [];
  for (const node of program.body) {
    const d = node.type === "ExportNamedDeclaration" ? node.declaration : node;
    if (!d) continue;
    if (d.type === "TSTypeAliasDeclaration") types.set(d.id.name, d.typeAnnotation);
    else if (d.type === "TSInterfaceDeclaration") types.set(d.id.name, d);
    if (node.type !== "ExportNamedDeclaration") continue;
    if (d.type === "FunctionDeclaration" && /^[A-Z]/.test(d.id.name)) comps.push({ name: d.id.name, fn: d, at: node.start });
    else if (d.type === "VariableDeclaration") for (const v of d.declarations) {
      let call = v.init;
      while (call?.type === "TSAsExpression") call = call.expression;
      if (call?.type !== "CallExpression" || !/^[A-Z][a-z]/.test(v.id.name)) continue;
      const fn = call.arguments.find((a) => /Function/.test(a.type));
      if (fn) comps.push({ name: v.id.name, fn, at: node.start, type: call.typeArguments?.params?.[1] });
    }
  }
  /** A local alias that is only a list of words is shown as those words. */
  const spell = (type) => {
    const t = types.get(type);
    if (t?.type !== "TSUnionType" || t.types.some((x) => x.type !== "TSLiteralType")) return type;
    const text = src.slice(t.start, t.end).replace(/\s+/g, " ").replace(/^\| /, "");
    return text.length <= 120 ? text : type;
  };
  const members = (t, out, native, seen = new Set()) => {
    if (!t) return;
    if (t.type === "TSParenthesizedType") return members(t.typeAnnotation, out, native, seen);
    if (t.type === "TSIntersectionType") return t.types.forEach((x) => members(x, out, native, seen));
    if (t.type === "TSUnionType") {
      const sides = t.types.map((x) => { const side = new Map(); members(x, side, native, new Set(seen)); return side; });
      for (const side of sides) for (const [name, p] of side) {
        const had = out.get(name);
        if (had && !had.type.includes(p.type)) had.type += ` | ${p.type}`;
        else if (!had) out.set(name, p);
        if (!sides.every((o) => o.get(name)?.required)) delete out.get(name).required;
      }
      return;
    }
    if (t.type === "TSInterfaceDeclaration") {
      for (const e of t.extends ?? []) members({ type: "TSTypeReference", typeName: e.expression, start: e.start, end: e.end }, out, native, seen);
      t = { type: "TSTypeLiteral", members: t.body.body };
    }
    if (t.type === "TSTypeReference") {
      const name = t.typeName?.name;
      if (NATIVE.test(src.slice(t.start, t.end))) native.on = true;
      else if (types.has(name) && !seen.has(name)) { seen.add(name); members(types.get(name), out, native, seen); }
      else if (/^(Omit|Pick|Partial|Required)$/.test(name)) members(t.typeArguments?.params?.[0], out, native, seen);
      return;
    }
    if (t.type !== "TSTypeLiteral") return;
    for (const m of t.members) {
      const name = m.key?.name ?? m.key?.value;
      if (!name) continue;
      const type = m.type === "TSMethodSignature" ? "function" : m.typeAnnotation ? src.slice(m.typeAnnotation.typeAnnotation.start, m.typeAnnotation.typeAnnotation.end).replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ") : "";
      if (type === "undefined" || type === "never") continue;
      const had = out.get(name);
      if (had) { if (!had.type.includes(type)) had.type += ` | ${type}`; continue; }
      const p = { name, type: spell(type), doc: docBefore(m.start) || COMMON[name] || "" };
      if (!m.optional) p.required = true;
      out.set(name, p);
    }
  };
  for (const c of comps) {
    const param = c.fn.params[0];
    const type = c.type ?? param?.typeAnnotation?.typeAnnotation;
    const props = new Map(), native = { on: false };
    members(type, props, native);
    const first = c.fn.body?.body?.[0]?.declarations?.[0];
    const pattern = param?.type === "ObjectPattern" ? param : first?.id?.type === "ArrayPattern" ? first.id.elements[0] : null;
    for (const p of pattern?.properties ?? []) {
      const prop = props.get(p.key?.name);
      if (prop && p.value?.type === "AssignmentPattern") {
        const v = src.slice(p.value.right.start, p.value.right.end).replace(/\s+/g, " ");
        if (v.length <= 40) prop.def = v;
      }
    }
    c.shared = [...props.keys()].filter((n) => SHARED.has(n));
    c.props = [...props.values()].filter((p) => !SHARED.has(p.name));
    c.native = native.on;
    c.doc = docBefore(c.at);
  }
  return { src, comps: comps.filter((c) => c.props.length || c.shared.length || c.doc) };
}

/* How it works, from what the source really uses. */
function how(src, files) {
  const has = (re) => re.test(src);
  const uses = (n) => files.some((f) => f.endsWith(n)) && src.includes(basename(n).replace(/\.tsx?$/, ""));
  const out = [];
  if (uses("shared/Anchored.tsx")) out.push("Its panel is drawn at the end of the page, so nothing clips it. It sits by its trigger, flips to stay on screen, and closes on Escape or a press outside.");
  if (uses("shared/useOverlay.ts")) out.push("It is a real overlay: focus is kept inside and given back on close, the page behind stops scrolling, and Escape closes the top layer only.");
  if (has(/useControllable\(|useControllable</)) out.push("It keeps its own state when you leave the value out, and follows yours when you pass it.");
  if (has(/useAction\(/)) out.push("An `onClick` that returns a promise drives it: a spinner after 150 ms, then a tick and one pulse. A rejected promise shows neither.");
  if (has(/springFirm/)) out.push("Parts that stop against an edge move on a spring with no overshoot.");
  else if (has(/spring(Soft)?\b/) && has(/motion\/react/)) out.push("Movement runs on Kiln's soft spring, using transform and opacity.");
  if (has(/useLoop\(/)) out.push("Its loop runs on the compositor and stops while it is off screen.");
  if (has(/useMotionValue|useScroll\(|useTransform\(/)) out.push("Pointer and scroll movement goes through motion values, so following it causes no React render.");
  if (has(/k-swap/)) out.push("Icons that change share one cell and cross-fade through a small blur.");
  if (has(/k-scroll/)) out.push("Scrolling is the browser's own, and it stretches and springs back at the edge.");
  if (has(/drag(Elastic|Constraints)/)) out.push("Dragging past the end meets resistance, then springs back.");
  if (has(/contain:strict/)) out.push("Only the rows near the viewport are drawn.");
  if (has(/announce\(|aria-live|role="status"/)) out.push("Changes are spoken to screen readers through a live region.");
  if (has(/Intl\.|toLocale/)) out.push("Dates and numbers are formatted by the browser's `Intl`.");
  if (has(/<svg/) && files[0].includes("/charts/")) out.push("It is drawn as SVG, with no chart library.");
  if (has(/IntersectionObserver|useInView|whileInView/)) out.push("It waits until it is on screen before it starts.");
  return out;
}

const FEATURES = { reduceMotion: "reduced motion", noFlashing: "no flashing", calm: "calm", highContrast: "high contrast", strongFocus: "strong focus", textScale: "text size", readableFont: "readable font", textSpacing: "text spacing", largeTargets: "large targets", colourSafe: "colour-safe", extendedTime: "extended time", screenReaderHints: "screen-reader hints", captions: "captions" };

function supports(comps, src, meta) {
  const props = new Set(comps.flatMap((c) => c.props.map((p) => p.name)));
  const shared = new Set(comps.flatMap((c) => c.shared));
  const out = [];
  const size = comps.flatMap((c) => c.props).find((p) => p.name === "size");
  if (size) out.push(/number/.test(size.type) ? "Any size in pixels" : "Three sizes: sm, md and lg");
  if (/useControllable/.test(src)) out.push("Controlled and uncontrolled use");
  if (shared.has("labels")) out.push("Every word can be changed or translated with `labels`");
  if (props.has("locale")) out.push("Any `locale` for dates and numbers");
  if (shared.has("icons")) out.push("Your own icons with `icons`");
  if (comps.some((c) => c.native)) out.push("Every native attribute of its element");
  if (/(CONTROL|TRACK)_FIT\)|FITS\[|\{ height: \d+ \}\)|k-ctl-|shared\/Field|<TextField/.test(src)) out.push("Text and icons that follow its height (`scale`)");
  else out.push("Any size you set with a number, such as `scale={1.25}`, up to what fits its box");
  if (/@container|auto-fi(t|ll),minmax/.test(src)) out.push("A layout that follows its own box, not the window");
  if (meta?.features?.length) out.push(`Accessibility: ${meta.features.map((f) => FEATURES[f] ?? f).join(", ")}`);
  out.push("Light and dark, and every colorway");
  return out;
}

const outDir = join(root, "src/gallery/docs"), mdDir = join(root, "docs/components");
for (const d of [outDir, mdDir]) mkdirSync(d, { recursive: true });
// Only what changed is written, and only what is stale is removed: a running dev server would trip over an empty folder.
const kept = new Set();
const current = (path) => { try { return readFileSync(path, "utf8"); } catch { return null; } };
const put = (path, text) => { kept.add(path); if (current(path) !== text) writeFileSync(path, text); };
const bars = (t) => t.replace(/\\/g, "\\\\").replace(/\|/g, "\\|");
const cell = (t) => bars(t).replace(/</g, "&lt;");
let count = 0, props = 0;
const undocumented = [];
for (const g of groups) {
  const json = {};
  let md = `# ${g.name}\n\n${g.summary}\n\nGenerated from the source by \`npm run gen:docs\`; do not edit. Every component also takes the [feel props](../FEEL.md).\n`;
  for (const id of g.entries) {
    const e = entries.get(id);
    if (!e) continue;
    const main = e.files[0];
    if (!/\.tsx?$/.test(main)) { json[id] = { what: e.summary, how: [], supports: [], parts: [], keys: [] }; continue; }
    const { src, comps } = readComponents(main);
    // A second component of the same family that has no entry of its own is documented here too.
    for (const f of e.files.slice(1)) if (dirname(f) === dirname(main) && f.includes("/buttons/Split")) comps.push(...readComponents(f).comps);
    const lead = comps.filter((c) => c.doc);
    const what = [e.summary, ...(lead.length === 1 ? [lead[0].doc] : [])].join(" ");
    const doc = {
      what,
      how: HOW[id] ? [HOW[id], ...how(src, e.files)] : how(src, e.files),
      supports: supports(comps, src, a11y[id]),
      keys: a11y[id]?.keys ?? [],
      parts: comps.map((c) => ({ name: c.name, ...(lead.length > 1 && c.doc ? { doc: c.doc } : {}), props: c.props })),
    };
    json[id] = doc;
    count++;
    props += doc.parts.reduce((n, p) => n + p.props.length, 0);
    if (!doc.how.length) undocumented.push(id);
    md += `\n## ${e.name}\n\n${doc.what}\n\n`;
    if (doc.how.length) md += `**How it works.** ${doc.how.join(" ")}\n\n`;
    md += `**Supports**\n\n${doc.supports.map((s) => `- ${s}`).join("\n")}\n`;
    if (doc.keys.length) md += `\n| Key | Does |\n| --- | --- |\n${doc.keys.map(([k, v]) => `| ${cell(k)} | ${cell(v)} |`).join("\n")}\n`;
    for (const p of doc.parts) {
      if (!p.props.length) continue;
      md += `\n### \`${p.name}\`\n\n${p.doc ? `${p.doc}\n\n` : ""}| Prop | Type | Default | |\n| --- | --- | --- | --- |\n`;
      md += p.props.map((x) => `| \`${x.name}\`${x.required ? " (required)" : ""} | \`${bars(x.type)}\` | ${x.def ? `\`${bars(x.def)}\`` : ""} | ${cell(x.doc)} |`).join("\n") + "\n";
    }
    md += `\nSource: [\`${main}\`](../../${main})\n`;
  }
  put(join(outDir, `${g.id}.json`), JSON.stringify(json));
  put(join(mdDir, `${g.id}.md`), md);
}
put(join(outDir, "counts.json"), JSON.stringify({ entries: count, props }));
put(join(mdDir, "README.md"), `# Components\n\n${groups.map((g) => `- [${g.name}](${g.id}.md): ${g.summary}`).join("\n")}\n`);
for (const d of [outDir, mdDir]) for (const f of readdirSync(d)) if (!kept.has(join(d, f))) rmSync(join(d, f));
console.log(`gen-docs: ${count} entries, ${props} props -> src/gallery/docs, docs/components`);
if (process.argv.includes("--check") && undocumented.length) console.log(`no "how it works" line: ${undocumented.join(", ")}`);
