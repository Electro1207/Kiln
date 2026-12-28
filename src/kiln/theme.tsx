import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { colorwayCss, colorwayOwnMode, type ColorwayTheme } from "./colorway";

export type ThemeMode = "light" | "dark" | "system";

type ThemeContextValue = {
  mode: ThemeMode;
  /** The mode actually showing after "system" is resolved. */
  resolved: "light" | "dark";
  /** Change mode. Pass the clicked element and the new theme spreads from it. */
  setMode: (mode: ThemeMode, origin?: HTMLElement | null) => void;
  toggle: (origin?: HTMLElement | null) => void;
  /** The colorways passed to ThemeProvider (empty when none). */
  colorways: ColorwayTheme[];
  /** Id of the colorway in use, or undefined when the page uses tokens.css as it is. */
  colorway: string | undefined;
  /** Recolour the page. Pass the clicked element and the new colours spread from it. */
  setColorway: (id: string, origin?: HTMLElement | null) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
/* Actions live in their own context with a value that never changes, so anything that only
   needs to switch the theme (a shell, a toggle in a menu) never re-renders when it switches. */
type ThemeActions = Pick<ThemeContextValue, "setMode" | "toggle" | "setColorway">;
const ThemeActionsContext = createContext<ThemeActions | null>(null);
const STORAGE_KEY = "kiln-theme";
const COLORWAY_KEY = "kiln-colorway";
const STYLE_ID = "kiln-colorway";

function readStored(): ThemeMode {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === "light" || v === "dark" || v === "system") return v;
  } catch { /* storage blocked */ }
  return "system";
}

function readColorway(colorways: ColorwayTheme[], fallback?: string) {
  if (!colorways.length) return undefined;
  try {
    const v = localStorage.getItem(COLORWAY_KEY);
    if (v && colorways.some((g) => g.id === v)) return v;
  } catch { /* storage blocked */ }
  return colorways.some((g) => g.id === fallback) ? fallback : colorways[0].id;
}

function systemPrefersDark() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function writeColorwayCss(g: ColorwayTheme | undefined) {
  let tag = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
  if (!g) return tag?.remove();
  if (!tag) {
    tag = document.createElement("style");
    tag.id = STYLE_ID;
    document.head.appendChild(tag);
  }
  tag.textContent = colorwayCss(g);
}

/** How the page changes theme: a spreading blot of ink, a plain circle, or at once. */
export type ThemeTransition = "ink" | "circle" | "none";

const eased = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const n1 = (v: number) => v.toFixed(1);

/** A closed curve through points round a centre, always with the same commands so two of them can be tweened. */
function curve(cx: number, cy: number, count: number, radius: (angle: number) => number) {
  const pts = Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    const r = radius(a);
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  });
  const mid = (i: number) => {
    const p = pts[i % count], q = pts[(i + 1) % count];
    return `${n1((p[0] + q[0]) / 2)} ${n1((p[1] + q[1]) / 2)}`;
  };
  return `M${mid(count - 1)}${pts.map((p, i) => `Q${n1(p[0])} ${n1(p[1])} ${mid(i)}`).join("")}Z`;
}

/** Ink dropped at x, y: a ragged edge whose fingers run ahead, and drops that land first and are swallowed. */
function inkFrames(x: number, y: number, reach: number) {
  const turn = () => Math.random() * Math.PI * 2;
  const lobes = [[3, 0.42], [5, 0.3], [8, 0.2], [13, 0.12]].map(([k, amp]) => ({ k, amp, phase: turn() }));
  const rough = (a: number) => lobes.reduce((s, l) => s + l.amp * Math.sin(l.k * a + l.phase), 0);
  const drops = Array.from({ length: 9 }, (_, i) => ({
    angle: (i / 9) * Math.PI * 2 + Math.random() * 0.5,
    at: 0.16 + Math.random() * 0.5,
    size: 0.018 + Math.random() * 0.035,
    phase: turn(),
  }));
  const steps = 16;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const front = eased(t) * reach * 1.45;
    // The edge is raggedest half-way and calms down as it leaves the screen.
    const ragged = 0.34 * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.1));
    const blot = curve(x, y, 72, (a) => front * (1 + ragged * rough(a)));
    const spots = drops.map((d) => {
      const far = d.at * reach * 1.3;
      const grown = Math.min(1, Math.max(0, (front / far - 0.62) / 0.25));
      return curve(x + Math.cos(d.angle) * far, y + Math.sin(d.angle) * far, 10, (a) => grown * d.size * reach * (1 + 0.18 * Math.sin(3 * a + d.phase)));
    });
    return `path("${blot}${spots.join("")}")`;
  });
}

type Transition = { ready: Promise<void>; finished: Promise<void> };

/** Run `apply` inside a view transition whose new state spreads from `origin`. */
export function revealTheme(origin: HTMLElement | null | undefined, how: ThemeTransition, apply: () => void) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.hasAttribute("data-k-reduce-motion");
  const doc = document as Document & { startViewTransition?: (cb: () => void) => Transition };
  if (!doc.startViewTransition || reduce || how === "none") return apply();
  const rect = origin?.getBoundingClientRect();
  const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  const y = rect ? rect.top + rect.height / 2 : 0;
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const run = doc.startViewTransition(apply);
  run.ready
    .then(() => {
      const ink = how === "ink";
      const clipPath = ink ? inkFrames(x, y, r) : [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`];
      document.documentElement.animate({ clipPath }, {
        duration: ink ? 800 : 620,
        easing: ink ? "linear" : "cubic-bezier(0.65, 0, 0.35, 1)",
        fill: "both",
        pseudoElement: "::view-transition-new(root)",
      });
    })
    .catch(() => { /* skipped: the new theme is already showing */ });
  run.finished.catch(() => {});
}

export type ThemeProviderProps = {
  children: ReactNode;
  /** Mode before the visitor picks one. Default "system". */
  defaultMode?: ThemeMode;
  /**
   * Whole themes to switch between, each made from a few colours (see `ColorwayTheme` in colorway.ts and
   * `kilnColorways` for examples). The visitor's choice is remembered. Leave out to use tokens.css as it is.
   */
  colorways?: ColorwayTheme[];
  /** Id of the colorway before the visitor picks one. Default: the first. */
  defaultColorway?: string;
  /** How a change of theme or colorway spreads over the page. Default `ink`. */
  transition?: ThemeTransition;
};

export function ThemeProvider({ children, defaultMode, colorways = NONE, defaultColorway, transition = "ink" }: ThemeProviderProps) {
  const [colorway, setColorwayState] = useState<string | undefined>(() => readColorway(colorways, defaultColorway));
  const own = (id: string | undefined) => { const g = colorways.find((x) => x.id === id); return g ? colorwayOwnMode(g) : undefined; };
  const [mode, setModeState] = useState<ThemeMode>(() => own(colorway) ?? defaultMode ?? readStored());
  const [systemDark, setSystemDark] = useState(systemPrefersDark);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => setSystemDark(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const resolved: "light" | "dark" = mode === "system" ? (systemDark ? "dark" : "light") : mode;

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", resolved === "dark");
  }, [resolved]);

  // The colorway's colours sit in one <style> after tokens.css; written before paint so nothing flashes.
  const how = useRef(transition);
  useLayoutEffect(() => { how.current = transition; });
  const colorwaysRef = useRef(colorways);
  useLayoutEffect(() => { colorwaysRef.current = colorways; });
  useLayoutEffect(() => {
    writeColorwayCss(colorways.find((g) => g.id === colorway));
  }, [colorway, colorways]);
  useEffect(() => () => writeColorwayCss(undefined), []);

  const setMode = useCallback((next: ThemeMode, origin?: HTMLElement | null) => {
    const root = document.documentElement;
    revealTheme(origin, how.current, () => {
      flushSync(() => setModeState(next));
      try { localStorage.setItem(STORAGE_KEY, next); } catch { /* ignore */ }
      // The class must change inside the callback so the new snapshot has it.
      root.classList.toggle("dark", next === "system" ? systemPrefersDark() : next === "dark");
    });
  }, []);

  const setColorway = useCallback((id: string, origin?: HTMLElement | null) => {
    const g = colorwaysRef.current.find((x) => x.id === id);
    if (!g) return;
    const ownMode = colorwayOwnMode(g);
    revealTheme(origin, how.current, () => {
      // Colours first, synchronously, so the transition's new snapshot already has them.
      writeColorwayCss(g);
      flushSync(() => {
        setColorwayState(id);
        if (ownMode) setModeState(ownMode);
      });
      if (ownMode) document.documentElement.classList.toggle("dark", ownMode === "dark");
      try { localStorage.setItem(COLORWAY_KEY, id); } catch { /* ignore */ }
    });
  }, []);

  const resolvedRef = useRef(resolved);
  useLayoutEffect(() => {
    resolvedRef.current = resolved;
  });
  const toggle = useCallback(
    (origin?: HTMLElement | null) => setMode(resolvedRef.current === "dark" ? "light" : "dark", origin),
    [setMode],
  );

  const actions = useMemo(() => ({ setMode, toggle, setColorway }), [setMode, toggle, setColorway]);
  const value = useMemo(() => ({ mode, resolved, setMode, toggle, colorways, colorway, setColorway }), [mode, resolved, setMode, toggle, colorways, colorway, setColorway]);
  return (
    <ThemeActionsContext.Provider value={actions}>
      <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
    </ThemeActionsContext.Provider>
  );
}

const NONE: ColorwayTheme[] = [];

/** Switch the theme without subscribing to it: the caller never re-renders on a theme change. */
export function useThemeActions() {
  const ctx = useContext(ThemeActionsContext);
  if (!ctx) throw new Error("useThemeActions must be used inside <ThemeProvider>");
  return ctx;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
