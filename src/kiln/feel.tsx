/* Kiln feel: how every component answers the hand. One set of props (FeelProps) works on every
   component, and each one is a single word to switch off:

     <Button pressFeedback={false} />   <Table rubberBand={false} />   <Card primaryColor="#0a7" />

   The props become inherited CSS variables on the component's root, so they also reach everything
   nested inside it, and a nearer component can set them back. The moving parts (press, rubber band,
   scaling) are run by one small set of page-wide listeners, not by one listener per component. */

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode, type Ref } from "react";

/** `dynamic` follows the component's own box, `static` leaves text sizes to you, a number is a fixed zoom. */
export type FeelScale = "dynamic" | "static" | number;

/** Every Kiln component takes these. All are on by default. */
export type FeelProps = {
  /** Shrinks a little while pressed. `false` turns it off, a number sets how far (0.97 by default). */
  pressFeedback?: boolean | number;
  /** Pulse and ring on the control itself once its action has succeeded. */
  successPulse?: boolean;
  /** Icons that change cross-fade through a small blur. `false` keeps the fade and drops the blur. */
  iconBlur?: boolean;
  /** Scroll areas and sliders stretch past their edge and spring back. A number sets the give (0.55 by default). */
  rubberBand?: boolean | number;
  /** Small controls answer in a 44px area on touch screens. */
  hitArea?: boolean;
  /** Steps back: filled controls inside turn neutral, so the one loud action elsewhere stands out. */
  quiet?: boolean;
  /** Main colour: filled controls, links, rings and focus. Any CSS colour; the text on it is picked for contrast. */
  primaryColor?: string;
  /** Colour of neutral (secondary) controls. */
  secondaryColor?: string;
  /** Whether what is inside grows and shrinks with the component's box. Default `dynamic`. */
  scale?: FeelScale;
};

const KEYS = ["pressFeedback", "successPulse", "iconBlur", "rubberBand", "hitArea", "quiet", "primaryColor", "secondaryColor", "scale"] as const;
const NO_FEEL: FeelProps = {};

/** Takes the feel props out of a component's props: `const [{ title, ...rest }, feel] = useFeelProps(props)`.
    Named as a hook so React Compiler treats what it returns as frozen, like the props themselves. */
export function useFeelProps<P extends object>(props: P): [P, FeelProps] {
  if (!KEYS.some((k) => k in props)) return [props, NO_FEEL];
  const own = { ...props } as Record<string, unknown>;
  const feel: Record<string, unknown> = {};
  for (const k of KEYS) {
    if (own[k] !== undefined) feel[k] = own[k];
    delete own[k];
  }
  return [own as P, feel as FeelProps];
}

/** Black or white, whichever reads better on `c` (the exact WCAG luminance test, done by CSS). */
const inkOn = (c: string) => {
  const v = "clamp(0, (0.179 - (0.2126 * r + 0.7152 * g + 0.0722 * b)) * 10000, 1)";
  return `color(from ${c} srgb-linear ${v} ${v} ${v})`;
};
const step = (c: string) => `color-mix(in oklab, ${c} 88%, var(--k-ink))`;
const amount = (v: boolean | number, on: number, off: number) => String(v === true ? on : v === false ? off : v);

/** The CSS variables a set of feel props stands for. */
export function feelVars(f: FeelProps): CSSProperties | undefined {
  const s: Record<string, string | number> = {};
  if (f.pressFeedback !== undefined) s["--k-press"] = amount(f.pressFeedback, 0.97, 1);
  if (f.successPulse !== undefined) s["--k-success"] = f.successPulse ? "1" : "0";
  if (f.iconBlur !== undefined) s["--k-icon-blur"] = f.iconBlur ? "4px" : "0px";
  if (f.rubberBand !== undefined) s["--k-rubber"] = amount(f.rubberBand, 0.55, 0);
  if (f.hitArea !== undefined) s["--k-hit"] = f.hitArea ? "44px" : "0px";
  if (f.quiet) {
    s["--k-btn-primary"] = "var(--k-btn-secondary)";
    s["--k-btn-primary-hover"] = "var(--k-btn-secondary-hover)";
    s["--k-btn-primary-ink"] = "var(--k-btn-secondary-ink)";
  }
  if (f.secondaryColor) {
    s["--k-btn-secondary"] = f.secondaryColor;
    s["--k-btn-secondary-hover"] = step(f.secondaryColor);
    s["--k-btn-secondary-ink"] = inkOn(f.secondaryColor);
  }
  if (f.primaryColor) {
    const c = f.primaryColor;
    if (!f.quiet) {
      s["--k-btn-primary"] = c;
      s["--k-btn-primary-hover"] = step(c);
      s["--k-btn-primary-ink"] = inkOn(c);
    }
    s["--k-accent"] = c;
    s["--k-accent-hover"] = step(c);
    s["--k-accent-soft"] = `color-mix(in srgb, ${c} 14%, var(--k-ground))`;
    s["--k-on-accent"] = inkOn(c);
    s["--k-focus-edge"] = c;
  }
  if (f.scale !== undefined) {
    s["--k-fit"] = f.scale === "dynamic" ? "1" : "0";
    if (typeof f.scale === "number") s.zoom = f.scale;
  }
  return Object.keys(s).length ? (s as CSSProperties) : undefined;
}

/** How a control's inside follows its height: its usual `height` in px, or `"auto"` when that is whatever its contents take. */
export type FeelFit = { height: number | "auto"; /** Follow the height exactly: for drawn controls, whose parts must meet the edges. */ exact?: boolean };

/** Controls without a set height: give one a height and what is inside follows. */
export const CONTROL_FIT: FeelFit = { height: "auto" };

export type FeelRootProps = { "data-k": ""; ref: (el: Element | null) => void; style?: CSSProperties };

/** Root attributes for the feel props. Called by `useA11yProps`; components rarely need it themselves. */
export function useFeelRoot(feel: FeelProps = NO_FEEL, fit?: FeelFit): FeelRootProps {
  const key = JSON.stringify(feel);
  const height = fit?.height === "auto" ? -1 : (fit?.height ?? 0);
  const exact = fit?.exact ?? false;
  const el = useRef<Element | null>(null);
  const ref = useCallback(
    (node: Element | null) => {
      if (el.current) { unfit(el.current); if (el.current instanceof HTMLElement) watchZoom(el.current, undefined); }
      el.current = node;
      if (!node) return;
      watchFit(node, { height, exact });
      if (node instanceof HTMLElement) watchZoom(node, (JSON.parse(key) as FeelProps).scale);
    },
    // `key` re-attaches the node when a feel prop such as `scale` changes.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
    [height, exact, key],
  );
  useEffect(startFeel, []);
  useFeelChange(key, el);
  return useMemo(() => {
    const style = feelVars(JSON.parse(key) as FeelProps);
    return { "data-k": "" as const, ref, ...(style ? { style } : {}) };
  }, [key, ref]);
}

/** Whatever sits inside re-reads its scale when the feel round it changes. */
function useFeelChange(key: string, el: { current: Element | null }) {
  const was = useRef(key);
  useEffect(() => {
    if (was.current === key) return;
    was.current = key;
    el.current?.querySelectorAll("[data-k]").forEach((n) => {
      const box = boxOf.get(n);
      if (box) refit(box);
    });
  }, [key, el]);
}

const joined = new WeakMap<object, Map<unknown, (el: never) => void>>();
/** The root's ref and one of your own as a single callback that stays the same between renders. */
export function joinRefs<T extends Element>(root: FeelRootProps["ref"], own: Ref<T> | undefined): (el: T | null) => void {
  let mine = joined.get(root);
  if (!mine) joined.set(root, (mine = new Map()));
  let both = mine.get(own) as ((el: T | null) => void) | undefined;
  if (!both) {
    both = (el) => {
      root(el);
      if (typeof own === "function") own(el);
      else if (own) (own as { current: T | null }).current = el;
    };
    mine.clear();
    mine.set(own, both as (el: never) => void);
  }
  return both;
}

/** Feel for a whole part of a page: `<Feel pressFeedback={false} scale="static">…</Feel>`. */
export function Feel({ children, ...feel }: FeelProps & { children: ReactNode }) {
  const el = useRef<HTMLDivElement>(null);
  const { scale } = feel;
  useFeelChange(JSON.stringify(feel), el);
  useLayoutEffect(() => {
    const node = el.current;
    if (!node) return;
    watchZoom(node, scale);
    return () => watchZoom(node, undefined);
  }, [scale]);
  return <div ref={el} className="contents" data-k-feel="" style={feelVars(feel)}>{children}</div>;
}

/** Feel for the whole page, menus and dialogs included. Put it once, near the root. */
export function FeelProvider({ children, ...feel }: FeelProps & { children: ReactNode }) {
  const key = JSON.stringify(feel);
  const page = useRef<Element | null>(null);
  useFeelChange(key, page);
  useLayoutEffect(() => {
    const root = (page.current = document.documentElement);
    const vars = Object.entries(feelVars(JSON.parse(key) as FeelProps) ?? {});
    for (const [k, v] of vars) root.style.setProperty(k, String(v));
    return () => vars.forEach(([k]) => root.style.removeProperty(k));
  }, [key]);
  return <>{children}</>;
}

/** Copies feel variables onto a panel drawn in a portal, which can't inherit them from its trigger. */
export function inheritFeel(from: Element | null | undefined, to: HTMLElement | null) {
  if (!from || !to) return;
  const seen = new Set<string>();
  for (let n: Element | null = from; n && n !== document.documentElement; n = n.parentElement) {
    const st = (n as HTMLElement).style;
    if (!st || !(n.hasAttribute("data-k") || n.hasAttribute("data-k-feel"))) continue;
    for (const p of Array.from(st)) {
      if (!FEEL_VAR.test(p) || seen.has(p)) continue;
      seen.add(p);
      to.style.setProperty(p, st.getPropertyValue(p));
    }
  }
}
const FEEL_VAR = /^--k-(press|success|icon-blur|rubber|hit|fit|btn-|accent|on-accent|focus-edge)/;

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const readVar = (el: Element, name: string, fallback: number) => {
  const n = parseFloat(getComputedStyle(el).getPropertyValue(name));
  return Number.isNaN(n) ? fallback : n;
};

/** True when movement is off here: the system setting, the in-app one, or a scope around `el`. */
export function movementOff(el?: Element | null): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches || Boolean((el ?? document.documentElement).closest("[data-k-reduce-motion]"));
}

/* ── Success ───────────────────────────────────────────────────────────────── */

/** The control confirms by itself: one small pulse and a ring that lets go. Call it only once the work is really done. */
export function pulseSuccess(el: HTMLElement | null | undefined) {
  if (!el?.animate || movementOff(el) || readVar(el, "--k-success", 1) === 0) return;
  el.animate({ scale: ["1", "1.03", "1"] }, { duration: 400, easing: EASE });
  const ring = "var(--k-positive)";
  el.animate(
    [
      { outline: `2px solid ${ring}`, outlineOffset: "3px" },
      { outline: "2px solid transparent", outlineOffset: "7px" },
    ],
    { duration: 600, easing: EASE },
  );
}

export type ActionStatus = "idle" | "pending" | "success";

/**
 * Runs a click handler and follows its promise. A handler that returns nothing behaves as always. One that
 * returns a promise moves through `pending` (shown after 150 ms, so quick work never flashes a spinner) to
 * `success` for 1.2 s. A rejected promise, or one that resolves to `false`, goes back to `idle` with no tick.
 */
export function useAction<E extends { currentTarget: EventTarget | null }>(handler: ((e: E) => unknown) | undefined, onSuccess?: () => void) {
  const [status, setStatus] = useState<ActionStatus>("idle");
  const busy = useRef(false);
  const run = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => { run.current++; busy.current = false; clearTimeout(timer.current); }, []);
  const onClick = (e: E) => {
    if (busy.current) return;
    const el = e.currentTarget as HTMLElement | null;
    const result = handler?.(e);
    if (!result || typeof (result as PromiseLike<unknown>).then !== "function") return;
    const id = ++run.current;
    busy.current = true;
    clearTimeout(timer.current);
    setStatus("idle");
    timer.current = setTimeout(() => setStatus("pending"), 150);
    const settle = (ok: boolean) => {
      if (id !== run.current) return;
      busy.current = false;
      clearTimeout(timer.current);
      const show = ok && (!el || readVar(el, "--k-success", 1) !== 0);
      setStatus(show ? "success" : "idle");
      if (!show) return;
      pulseSuccess(el);
      onSuccess?.();
      timer.current = setTimeout(() => setStatus("idle"), 1200);
    };
    return (result as Promise<unknown>).then(
      (v) => settle(v !== false),
      (err) => { settle(false); throw err; },
    );
  };
  return [status, onClick] as const;
}

/* ── Prefetch ──────────────────────────────────────────────────────────────── */

const fetched = new Map<string, { promise: Promise<unknown>; at: number }>();

/**
 * Loads once per key: hover, focus and click share the same request. The result is kept for `maxAge` ms
 * (30 s). Put the user or team in the key, and call `clearPrefetched()` on sign-out.
 */
export function prefetch<T>(key: string, load: () => Promise<T>, maxAge = 30_000): Promise<T> {
  const hit = fetched.get(key);
  if (hit && Date.now() - hit.at < maxAge) return hit.promise as Promise<T>;
  const entry = { promise: load(), at: Date.now() };
  fetched.set(key, entry);
  entry.promise.catch(() => { if (fetched.get(key) === entry) fetched.delete(key); });
  return entry.promise;
}
/** Forgets one prefetched key, or all of them. */
export function clearPrefetched(key?: string) {
  if (key === undefined) fetched.clear();
  else fetched.delete(key);
}
/** Spread on a link or button: starts loading on hover, focus or touch, before the click. */
export function prefetchProps(key: string, load: () => Promise<unknown>) {
  const go = () => void prefetch(key, load).catch(() => {});
  return { onPointerEnter: go, onFocus: go, onPointerDown: go };
}

/* ── Rubber band ───────────────────────────────────────────────────────────── */

/** iOS resistance: the further past the edge, the less it gives. */
export function rubber(offset: number, dimension: number, give = 0.55): number {
  if (!offset || !dimension || !give) return 0;
  return Math.sign(offset) * (1 - 1 / ((Math.abs(offset) * give) / dimension + 1)) * dimension;
}

/** How far `scale` has zoomed an element. Pointer positions come in screen pixels: divide by this to get the element's own. */
export const zoomOf = (el: Element) => (el as Element & { currentCSSZoom?: number }).currentCSSZoom ?? 1;

/** How much give an element has: 0 when its rubber band is off or movement is reduced. */
export const rubberGive = (el: Element) => (movementOff(el) ? 0 : readVar(el, "--k-rubber", 0.55));

/** macOS and iOS already stretch at the edge; a second bounce on top would fight it. */
const nativeBounce = () => /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);

type Axis = "x" | "y";
type Band = { el: HTMLElement; kids: HTMLElement[]; axis: Axis; pull: number; give: number };
let band: Band | null = null;

function room(el: Element, axis: Axis, dir: number) {
  const cs = getComputedStyle(el);
  const flow = axis === "y" ? cs.overflowY : cs.overflowX;
  const page = el === document.scrollingElement;
  // The page itself scrolls unless a dialog has locked it.
  const scrollable = page ? flow !== "hidden" && getComputedStyle(document.body).overflowY !== "hidden" : flow === "auto" || flow === "scroll";
  if (!scrollable) return { scrolls: false, left: 0 };
  const h = el as HTMLElement;
  const size = axis === "y" ? h.scrollHeight - h.clientHeight : h.scrollWidth - h.clientWidth;
  const at = Math.abs(axis === "y" ? h.scrollTop : h.scrollLeft);
  return { scrolls: size > 1, left: dir > 0 ? size - at : at };
}

/** Who a scroll at `target` belongs to: the nearest area that can still move that way, or, when none can
    (the page included), the nearest Kiln scroll area, which stretches. */
function ownerOf(target: Element | null, axis: Axis, dir: number): HTMLElement | null {
  let stretch: HTMLElement | null = null;
  for (let n = target; n; n = n.parentElement) {
    const r = room(n, axis, dir);
    if (!r.scrolls) continue;
    if (r.left > 1) return n as HTMLElement;
    if (!stretch && n.classList.contains("k-scroll")) stretch = n as HTMLElement;
    const cs = getComputedStyle(n);
    if ((axis === "y" ? cs.overscrollBehaviorY : cs.overscrollBehaviorX) !== "auto") break;
  }
  return stretch;
}

/** Moves what is inside, so the area keeps its own edge, border and shadow, and its scroll range. */
function drawBand(b: Band, d: number) {
  const t = d ? (b.axis === "y" ? `0 ${(-d).toFixed(2)}px` : `${(-d).toFixed(2)}px 0`) : "";
  for (const k of b.kids) k.style.translate = t;
}

function pullBand(el: HTMLElement, axis: Axis, delta: number, dimension: number) {
  if (band && (band.el !== el || band.axis !== axis)) releaseBand();
  if (!band) {
    const give = readVar(el, "--k-rubber", 0.55);
    if (!give) return;
    let view = el.getBoundingClientRect();
    // The page itself (`<html class="k-scroll">`) moves what is in the body; pinned bars stay where they are.
    const page = el === document.scrollingElement;
    if (page) view = new DOMRect(0, 0, window.innerWidth, window.innerHeight);
    const kids = Array.from(page ? document.body.children : el.children).filter((k): k is HTMLElement => {
      if (!(k instanceof HTMLElement)) return false;
      const r = k.getBoundingClientRect();
      if (r.bottom < view.top - 80 || r.top > view.bottom + 80 || r.right < view.left - 80 || r.left > view.right + 80) return false;
      k.getAnimations().forEach((a) => a.id === "k-band" && a.cancel());
      const cs = getComputedStyle(k);
      return cs.translate === "none" && !(page && cs.position === "fixed");
    });
    band = { el, kids, axis, pull: 0, give };
  }
  band.pull += delta;
  drawBand(band, rubber(band.pull, dimension, band.give));
}

function releaseBand() {
  const b = band;
  band = null;
  if (!b) return;
  const from = b.kids[0]?.style.translate;
  drawBand(b, 0);
  if (!from) return;
  for (const k of b.kids) k.animate({ translate: [from, "0px 0px"] }, { duration: 380, easing: EASE }).id = "k-band";
}

/* ── Scaling ───────────────────────────────────────────────────────────────── */

/* A control follows its height: twice as tall is about twice the text, held back so the contents always fit.
   Cards, charts and page sections keep the page's own text size; they answer a narrow box by wrapping.
   `height` is the usual height in px, -1 when it is whatever the contents take, 0 when only an own `k-ctl-*` box follows. */
type Fit = { height: number; exact: boolean };
type Fitted = { fit: Fit; applied: number; w: number; h: number; usual: number };
const fits = new WeakMap<Element, Fitted>();
const boxOf = new WeakMap<Element, HTMLElement>();
/** Boxes whose size depends on the room round them, by the element that gives the room. */
const guests = new WeakMap<Element, Set<HTMLElement>>();
const hostsOf = new WeakMap<HTMLElement, Set<Element>>();
const hostSize = new WeakMap<Element, { h: number; later?: number }>();
const roomWas = new WeakMap<HTMLElement, string>();
/** Parts of a page with a number for `scale`, and that number. */
const zooms = new WeakMap<HTMLElement, number>();
let sizes: ResizeObserver | null = null;
const CTL = ".k-ctl-sm, .k-ctl-md, .k-ctl-lg";

function watchFit(root: Element, fit: Fit) {
  if (typeof ResizeObserver === "undefined" || !(root instanceof HTMLElement)) return;
  const inner = root.matches(CTL) ? root : (Array.from(root.querySelectorAll(CTL)).find((n) => n.parentElement?.closest("[data-k]") === root) ?? null);
  const box = (fit.height ? root : inner) as HTMLElement | null;
  if (!box) return;
  startSizes();
  fits.set(box, { fit, applied: 1, w: -1, h: -1, usual: 0 });
  boxOf.set(root, box);
  box.setAttribute("data-k-fit", "height");
  sizes!.observe(box, { box: "border-box" });
}

function startSizes() {
  if (sizes) return;
  sizes = new ResizeObserver((all) => all.forEach(({ target }) => {
    if (fits.has(target)) refit(target as HTMLElement);
    if (guests.has(target)) roomChanged(target);
  }));
  // Words change width when the page's font arrives.
  void document.fonts?.ready.then(() => document.querySelectorAll<HTMLElement>("[data-k-fit], [data-k-zoom]").forEach((n) => { if (zooms.has(n)) holdZoom(n); if (fits.has(n)) refit(n, true); }));
}

/* ── Room: nothing may leave its box ───────────────────────────────────────── */

const parentBox = (el: Element): HTMLElement | null => {
  let p = el.parentElement;
  while (p && getComputedStyle(p).display === "contents") p = p.parentElement;
  return p;
};

const widths = (guest: HTMLElement) => Array.from(hostsOf.get(guest) ?? [], (h) => (h as HTMLElement).offsetWidth).join();

function lodge(guest: HTMLElement, hosts: Element[]) {
  leave(guest);
  hostsOf.set(guest, new Set(hosts));
  roomWas.set(guest, widths(guest));
  for (const h of hosts) {
    if (!guests.has(h)) guests.set(h, new Set());
    guests.get(h)!.add(guest);
    if (!hostSize.has(h)) hostSize.set(h, { h: (h as HTMLElement).offsetHeight });
    if (!fits.has(h)) sizes?.observe(h, { box: "border-box" });
  }
}

function leave(guest: HTMLElement) {
  for (const h of hostsOf.get(guest) ?? []) {
    const all = guests.get(h);
    all?.delete(guest);
    if (all?.size) continue;
    guests.delete(h);
    clearTimeout(hostSize.get(h)?.later);
    hostSize.delete(h);
    if (!fits.has(h)) sizes?.unobserve(h);
  }
  hostsOf.delete(guest);
}

function roomChanged(host: Element) {
  const was = hostSize.get(host);
  if (!was || !(host instanceof HTMLElement)) return;
  const all = Array.from(guests.get(host) ?? []);
  for (const g of all) {
    if (widths(g) === roomWas.get(g)) continue;
    if (zooms.has(g)) holdZoom(g);
    else refit(g, true);
  }
  // Only taller: something inside opened or arrived. Look again once it has settled.
  const h = host.offsetHeight;
  if (h === was.h) return;
  was.h = h;
  if (!all.some((g) => zooms.has(g))) return;
  clearTimeout(was.later);
  was.later = window.setTimeout(() => { for (const g of guests.get(host) ?? []) if (zooms.has(g)) holdZoom(g); was.h = host.offsetHeight; }, 120);
}

const flat = (el: Element): ChildNode[] => Array.from(el.childNodes).flatMap((n) => (n instanceof Element && getComputedStyle(n).display === "contents" ? flat(n) : [n]));

/** How far, in px, something in the flow of `el` reaches past its edges. Boxes that scroll or cut text short with dots are fine. */
function spills(el: HTMLElement): number {
  const wide = el.scrollWidth > el.clientWidth;
  const tall = el.scrollHeight > el.clientHeight;
  if (!wide && !tall) return 0;
  const cs = getComputedStyle(el);
  // Inline text has no box of its own, and text for screen readers is squeezed into one on purpose.
  if (cs.display === "inline" || (el.clientWidth < 2 && cs.overflowX !== "visible")) return 0;
  if (/auto|scroll/.test(cs.overflowX + cs.overflowY) || cs.textOverflow === "ellipsis" || cs.webkitLineClamp !== "none") return 0;
  const own = el.getBoundingClientRect();
  const range = document.createRange();
  let far = 0;
  for (const n of flat(el)) {
    let r: DOMRect;
    if (n instanceof Element) {
      const c = getComputedStyle(n);
      if (/absolute|fixed/.test(c.position) || c.transform !== "none" || c.translate !== "none" || c.scale !== "none" || c.visibility === "hidden") continue;
      r = n.getBoundingClientRect();
      if (tall && c.display !== "inline" && r.height > 1 && r.bottom > own.bottom) far = Math.max(far, r.bottom - own.bottom);
    } else if (n.nodeType === 3 && n.textContent?.trim()) {
      range.selectNode(n);
      r = range.getBoundingClientRect();
      // Tight lines are always a little taller than their box; another line is not.
      if (tall && r.height > own.height + parseFloat(cs.fontSize) * zoomOf(el) * 0.6) far = Math.max(far, r.height - own.height);
    } else continue;
    if (wide && r.width > 1) far = Math.max(far, r.right - own.right, own.left - r.left);
  }
  return far > 0.5 ? far : 0;
}

type Spills = Map<Element, number>;
const note = (into: Spills, el: HTMLElement) => { const far = spills(el); if (far) into.set(el, far); };

/** Everything under `top` that spills. */
function spillsUnder(top: Element, into: Spills = new Map()): Spills {
  if (top instanceof HTMLElement) note(into, top);
  for (const c of Array.from(top.children)) if (c instanceof HTMLElement) spillsUnder(c, into);
  return into;
}

/** The largest size from 1 up to `wish` at which nothing spills that didn't at 1. */
function largest(wish: number, apply: (s: number) => void, look: () => Spills): number {
  apply(wish);
  if (wish <= 1) return wish;
  const bad = look();
  if (!bad.size) return wish;
  apply(1);
  const drawn = look();
  // What was drawn past an edge on purpose grows evenly with the size. A real spill grows faster than that.
  // A strip that already runs far past its window, such as a carousel's, is meant to.
  const strips = new Set(Array.from(drawn).filter(([n, far]) => far > n.getBoundingClientRect().width / 2).map(([n]) => n));
  const fine = (now: Spills, s: number) => Array.from(now).every(([n, far]) => strips.has(n) || far / s <= (drawn.get(n) ?? 0) * 1.1 + 0.75);
  let best = wish;
  if (!fine(bad, wish)) {
    best = 1;
    for (let i = 0, top = wish; i < 5; i++) {
      const mid = (best + top) / 2;
      apply(mid);
      if (fine(look(), mid)) best = mid;
      else top = mid;
    }
  }
  apply(best);
  return best;
}

/** A number for `scale` is the most a part of a page may grow: it stops where its contents would leave their boxes. */
function holdZoom(el: HTMLElement) {
  const wish = zooms.get(el);
  if (wish === undefined || !el.isConnected) return;
  const around = roomOf(el);
  const got = largest(wish, (z) => { el.style.zoom = String(Number(z.toFixed(3))); }, () => {
    const bad = spillsUnder(el);
    for (const a of around) note(bad, a);
    return bad;
  });
  el.setAttribute("data-k-zoom", got < wish - 0.005 ? "held" : "");
  roomWas.set(el, widths(el));
}

/** The boxes round an element, out to the first one that scrolls or clips. */
function roomOf(el: Element): HTMLElement[] {
  const all: HTMLElement[] = [];
  for (let p = parentBox(el); p && p !== document.body && all.length < 8; p = parentBox(p)) {
    all.push(p);
    if (getComputedStyle(p).overflowX !== "visible") break;
  }
  return all;
}

function watchZoom(el: HTMLElement, scale: FeelScale | undefined) {
  if (typeof ResizeObserver === "undefined") return;
  if (typeof scale !== "number" || scale === 1) {
    if (!zooms.has(el)) return;
    zooms.delete(el);
    leave(el);
    el.removeAttribute("data-k-zoom");
    return;
  }
  startSizes();
  zooms.set(el, scale);
  lodge(el, roomOf(el));
  holdZoom(el);
}

function unfit(root: Element) {
  const box = boxOf.get(root);
  if (!box) return;
  if (fits.get(box)?.applied !== 1) applyFit(box, 1);
  if (!zooms.has(box)) leave(box);
  if (!guests.has(box)) sizes?.unobserve(box);
  box.removeAttribute("data-k-fit");
  fits.delete(box);
  boxOf.delete(root);
}

/** The height a control has when nobody sets one. */
function usualHeight(box: HTMLElement, height: number): number {
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  if (height > 0) return (height * rem) / 16;
  if (box.matches(CTL)) return rem * (box.classList.contains("k-ctl-sm") ? 2 : box.classList.contains("k-ctl-lg") ? 3 : 2.5);
  const was = [box.style.getPropertyValue("height"), box.style.getPropertyPriority("height")];
  box.style.setProperty("height", "auto", "important");
  const h = box.offsetHeight;
  box.style.setProperty("height", was[0], was[1]);
  return h;
}

/** Leaves sizes near the usual one alone, then eases in, so nothing jumps while a box is being dragged. */
function follow(ratio: number): number {
  const d = Math.abs(ratio - 1);
  if (d < 0.12) return 1;
  const eased = d < 0.3 ? 1 + ((ratio - 1) * (d - 0.12)) / 0.18 : ratio;
  // Text a little behind the box keeps the air round it, as the built-in sizes do.
  return Math.min(4, Math.max(0.6, eased > 1 ? eased ** 0.85 : eased));
}

/** A button's words shrink no further than this. In less room than that they are cut short with dots. */
const LEAST = 0.8;
const PADDING = ["paddingLeft", "paddingRight"] as const;

function applyFit(box: HTMLElement, s: number, control = false) {
  const text = box.matches("input, textarea") || Array.from(box.childNodes).some((n) => n.nodeType === 3 && n.textContent?.trim());
  if (box.hasAttribute("data-k-scaled")) {
    box.style.removeProperty("--k-scale");
    box.removeAttribute("data-k-scaled");
    box.style.fontSize = "";
    for (const p of PADDING) box.style[p] = "";
  }
  if (s === 1) return;
  const cs = getComputedStyle(box);
  const size = parseFloat(cs.fontSize) * s;
  const pads = control ? PADDING.map((p) => parseFloat(cs[p]) * s) : [];
  if (text) box.style.fontSize = `${size}px`;
  pads.forEach((v, i) => { if (v) box.style[PADDING[i]] = `${v}px`; });
  box.style.setProperty("--k-scale", s.toFixed(3));
  box.setAttribute("data-k-scaled", text ? "text" : "");
}

/** How many times too big the contents are for the box: over 1 means they spill, on any side. */
function spill(box: HTMLElement, grown: boolean): number {
  // Only what takes up space counts: overlays such as a spinner's layer are as big as the box itself.
  let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
  const range = document.createRange();
  for (const n of Array.from(box.childNodes)) {
    const cs = n instanceof Element ? getComputedStyle(n) : null;
    if (cs && /absolute|fixed/.test(cs.position)) continue;
    // An element's own box, not a range over it: a range would count hidden screen reader text inside.
    const el = cs && cs.display !== "contents" ? (n as Element) : null;
    if (!el) range.selectNode(n);
    const r = (el ?? range).getBoundingClientRect();
    if (!r.width || !r.height) continue;
    left = Math.min(left, r.left); right = Math.max(right, r.right);
    top = Math.min(top, r.top); bottom = Math.max(bottom, r.bottom);
  }
  if (right < left) return 1;
  const cs = getComputedStyle(box);
  const zoom = zoomOf(box);
  const own = box.getBoundingClientRect();
  const pad = (parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight)) * zoom;
  // A button squeezed to a sliver gives up its padding before its text shrinks.
  const need = right - left + (grown ? pad : Math.min(pad, own.width / 4));
  const wide = own.width > 0 && need > own.width + 2 ? need / own.width : 1;
  // Contents that wrap get taller as they grow.
  const tall = (bottom - top) / own.height;
  return Math.max(wide, tall > 1.02 ? Math.sqrt(tall) * 1.02 : 1);
}

/** How many times too wide a control is for the boxes it stands in. */
function pokes(box: HTMLElement, hosts: HTMLElement[]): number {
  const a = box.getBoundingClientRect();
  let over = 0;
  for (const h of hosts) {
    if (getComputedStyle(h).overflowX !== "visible") break;
    const b = h.getBoundingClientRect();
    if (b.width > 1) over = Math.max(over, a.right - b.right, b.left - a.left);
  }
  return over > 1 && over < a.width ? a.width / (a.width - over) : 1;
}

function refit(box: HTMLElement, force = false) {
  const f = fits.get(box);
  if (!f) return;
  const w = box.offsetWidth;
  const h = box.offsetHeight;
  if (!w || !h) return;
  const cs = getComputedStyle(box);
  const off = parseFloat(cs.getPropertyValue("--k-fit")) === 0 || Boolean(box.closest("[data-k-large-targets]"));
  if (!force && h === f.h && w === f.w && f.applied === 1 && !off) return;
  if (f.applied !== 1) applyFit(box, 1, true);
  box.removeAttribute("data-k-tight");
  let s = 1;
  if (!off) {
    f.usual = usualHeight(box, f.fit.height);
    const ratio = f.usual ? box.offsetHeight / f.usual : 1;
    s = f.fit.exact ? ratio : follow(ratio);
    // Words typed in a field need room to be read, so a narrow field holds its text back.
    if (s > 1 && box.querySelector('input:not([role="spinbutton"], [inputmode="numeric"], [inputmode="decimal"]), textarea')) s = Math.max(1, Math.min(s, w / (f.usual * 4)));
    if (s !== 1) applyFit(box, s, true);
    // Buttons also shrink a little to keep their words inside; other controls cut long text short by themselves.
    const button = box.classList.contains("k-press");
    const least = button ? Math.min(s, LEAST) : 1;
    if (s > 1 || (button && (s < 1 || box.scrollWidth > box.clientWidth || box.offsetWidth < 64))) {
      // A few passes: the first is an estimate, because padding and gaps don't all grow alike.
      for (let i = 0; i < 3; i++) {
        const over = spill(box, s > 1);
        if (over <= 1 || s <= least) break;
        applyFit(box, (s = Math.max(least, s / over)), true);
      }
    }
    // Asking the browser first is cheap; measuring every part is not.
    if (s <= least && box.scrollWidth > box.clientWidth && spill(box, false) > 1) box.setAttribute("data-k-tight", "");
    // A control as wide as its words must also stay inside the boxes round it.
    if (s > 1 && !/absolute|fixed/.test(cs.position)) {
      const hosts = roomOf(box);
      for (let i = 0, over = pokes(box, hosts); i < 4 && over > 1 && s > 1; i++, over = pokes(box, hosts)) applyFit(box, (s = Math.max(1, s / over)), true);
      lodge(box, hosts);
    } else if (!zooms.has(box)) leave(box);
  }
  f.applied = s;
  f.w = box.offsetWidth;
  f.h = box.offsetHeight;
}

/* ── Press ─────────────────────────────────────────────────────────────────── */

const PRESSABLE = 'button, summary, [role="button"], [role="tab"], a.k-press, .k-press';
const NOT_PRESSED = '[role="slider"], [role="option"], [role^="menuitem"], [role="treeitem"], [disabled], [aria-disabled="true"], [data-k-no-press]';
let pressed: { el: HTMLElement; down: Animation; to: number } | null = null;

function press(target: EventTarget | null) {
  const el = (target as Element | null)?.closest?.<HTMLElement>(PRESSABLE);
  if (!el || pressed || el.matches(NOT_PRESSED) || !el.closest("[data-k]") || !el.animate) return;
  // Large rows and cards answer with their tint; a whole row shrinking looks like the page moved.
  if (!el.classList.contains("k-press") && (el.offsetWidth > 420 || el.offsetHeight > 96)) return;
  const to = readVar(el, "--k-press", 0.97);
  if (to === 1 || movementOff(el)) return;
  pressed = { el, to, down: el.animate({ scale: ["1", String(to)] }, { duration: 80, easing: "ease-out", fill: "forwards" }) };
}

function release() {
  const p = pressed;
  pressed = null;
  if (!p) return;
  // A quick tap still shows the whole press before it lets go.
  void p.down.finished.then(() => {
    p.down.cancel();
    p.el.animate({ scale: [String(p.to), "1"] }, { duration: 300, easing: EASE });
  }).catch(() => {});
}

/* ── One set of listeners for the page ─────────────────────────────────────── */

let started = false;
function startFeel() {
  if (started || typeof window === "undefined") return;
  started = true;
  const on = { passive: true, capture: true } as const;

  window.addEventListener("pointerdown", (e) => { if (e.button === 0) press(e.target); }, on);
  window.addEventListener("pointerup", release, on);
  window.addEventListener("pointercancel", release, on);
  window.addEventListener("dragstart", release, on);
  window.addEventListener("blur", release);
  window.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && !e.repeat && (e.target as Element)?.matches?.(PRESSABLE)) press(e.target); }, on);
  window.addEventListener("keyup", release, on);

  if (nativeBounce()) return;

  // Wheel and trackpad. A run of wheel events belongs to whatever it started on, as the browser's own
  // scrolling does, so an area that reaches its edge part-way through stretches instead of moving the page.
  let quiet: ReturnType<typeof setTimeout>;
  let last = 0;
  let owner: HTMLElement | null = null;
  let ending: ReturnType<typeof setTimeout>;
  let held: { el: HTMLElement; was: string } | null = null;
  const letGo = () => {
    if (held) held.el.style.overscrollBehavior = held.was;
    held = null;
  };
  window.addEventListener("wheel", (e) => {
    if (e.ctrlKey || e.defaultPrevented) return;
    const axis: Axis = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey ? "x" : "y";
    const raw = axis === "x" ? e.deltaX || e.deltaY : e.deltaY;
    if (!raw) return;
    const delta = raw * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1);
    const target = e.target as Element;
    if (e.timeStamp - last > 180) {
      letGo();
      owner = ownerOf(target, axis, delta);
      // While this run lasts the page behind waits; the next one, started at the edge, moves the page.
      if (owner?.classList.contains("k-scroll") && readVar(owner, "--k-rubber", 0.55)) {
        held = { el: owner, was: owner.style.overscrollBehavior };
        owner.style.overscrollBehavior = "contain";
      }
    }
    last = e.timeStamp;
    clearTimeout(ending);
    ending = setTimeout(letGo, 180);
    if (!owner?.classList.contains("k-scroll") || movementOff(owner)) return;
    if (room(owner, axis, delta).left > 1) return void releaseBand();
    pullBand(owner, axis, Math.max(-60, Math.min(60, delta)), 72);
    clearTimeout(quiet);
    quiet = setTimeout(releaseBand, 90);
  }, { passive: true });

  // A finger. Text fields and sliders inside keep their own drags.
  let start: { x: number; y: number; target: Element; el: HTMLElement | null; axis: Axis | null } | null = null;
  let prev = 0;
  window.addEventListener("touchstart", (e) => {
    releaseBand();
    const t = e.touches[0];
    const target = e.target as Element;
    start = e.touches.length > 1 || target.closest('input, textarea, [contenteditable="true"], [role="slider"]') ? null : { x: t.clientX, y: t.clientY, target, el: null, axis: null };
  }, on);
  window.addEventListener("touchmove", (e) => {
    if (!start || e.defaultPrevented) return;
    const t = e.touches[0];
    const dx = start.x - t.clientX;
    const dy = start.y - t.clientY;
    if (!start.axis) {
      if (Math.hypot(dx, dy) < 8) return;
      start.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      prev = start.axis === "x" ? t.clientX : t.clientY;
    }
    const now = start.axis === "x" ? t.clientX : t.clientY;
    const delta = prev - now;
    prev = now;
    if (!delta) return;
    if (!band) start.el = ownerOf(start.target, start.axis, delta);
    if (!start.el?.classList.contains("k-scroll") || movementOff(start.el) || (!band && room(start.el, start.axis, delta).left > 1)) return;
    pullBand(start.el, start.axis, delta, start.axis === "y" ? start.el.clientHeight : start.el.clientWidth);
  }, { passive: true });
  const end = () => { start = null; releaseBand(); };
  window.addEventListener("touchend", end, on);
  window.addEventListener("touchcancel", end, on);
}
