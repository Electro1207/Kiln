/* Gallery-only: every preview is a playground. Drag its right edge to resize it, and steer it with the
   feel props a component really answers to: they are found by looking at what the demo has drawn. */
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import type { Entry } from "./types";
import { CopyButton } from "../kiln/components/buttons/CopyButton";
import { IconButton } from "../kiln/components/buttons/IconButton";
import { SegmentedControl } from "../kiln/components/buttons/SegmentedControl";
import { ColorSwatches } from "../kiln/components/choice-controls/ColorSwatches";
import { Slider } from "../kiln/components/choice-controls/Slider";
import { ChipFilter } from "../kiln/components/pickers/ChipFilter";
import { Feel, type FeelProps } from "../kiln/feel";
import { useDragSize } from "./dragSize";

const THEME = "var(--k-btn-secondary)";
const COLOURS = [
  { value: THEME, name: "Theme colour", light: true },
  { value: "#0f766e", name: "Emerald City" },
  { value: "#b91c1c", name: "Red pill" },
  { value: "#facc15", name: "Yellow brick", light: true },
];
type Chip = "pressFeedback" | "successPulse" | "iconBlur" | "rubberBand" | "quiet";
/* What must be on screen for a prop to show. */
const CHIPS: { value: Chip; label: string; needs: string; only?: RegExp }[] = [
  { value: "pressFeedback", label: "Press", needs: 'button:not([role="switch"], [role="slider"]), [role="tab"], .k-press' },
  { value: "successPulse", label: "Success pulse", needs: "button", only: /\/(Button|IconButton|CopyButton)\.tsx$/ },
  { value: "iconBlur", label: "Icon blur", needs: ".k-swap" },
  { value: "rubberBand", label: "Rubber band", needs: '.k-scroll, [role="slider"]' },
  { value: "quiet", label: "Quiet", needs: ".bg-btn-primary" },
];
/* Folders whose components are controls: they are resized by height. The rest are zoomed as a whole. */
const CONTROLS = /components\/(buttons|text-input|choice-controls|pickers|status|data-display)\//;
const MIN = 320;

const start = { on: ["pressFeedback", "successPulse", "iconBlur", "rubberBand"] as string[], colour: THEME, still: false, size: 0 };

export function Playground({ entry, children }: { entry: Entry; children: ReactNode }) {
  const name = /components\/[^/]+\/([A-Z]\w*)\.tsx$/.exec(entry.files[0] ?? "")?.[1];
  return name ? <Play entry={entry} name={name}>{children}</Play> : <div className="@container">{children}</div>;
}

function Play({ entry, name, children }: { entry: Entry; name: string; children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const demo = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [found, setFound] = useState<{ chips: Chip[]; height: number }>({ chips: [], height: 0 });
  const [s, setS] = useState(start);
  const [width, setWidth] = useState(0);
  const [held, setHeld] = useState(0);
  const set = (part: Partial<typeof start>) => setS((was) => ({ ...was, ...part }));

  // The controls are only built once the preview is close, so a long page of demos stays light.
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const look = useCallback(() => {
    const el = demo.current;
    if (!el) return;
    const chips = CHIPS.filter((c) => (!c.only || c.only.test(entry.files[0])) && el.querySelector(c.needs)).map((c) => c.value);
    // Only the control on show is resized, not the small ones a bigger component is made of.
    const alone = CONTROLS.test(entry.files[0]) ? Array.from(el.querySelectorAll<HTMLElement>('[data-k-fit="height"]')).filter((n) => !(n.hasAttribute("data-k") && n.parentElement?.closest("[data-k]"))) : [];
    // Round controls stay round when only their height is set.
    for (const n of alone) if (!n.dataset.playFit) n.dataset.playFit = n.offsetWidth === n.offsetHeight ? "square" : "height";
    const control = alone[0]?.closest("[data-k]") === el.querySelector("[data-k]") ? alone[0] : null;
    setFound((was) => {
      const height = was.height || control?.offsetHeight || 0;
      return was.height === height && was.chips.join() === chips.join() ? was : { chips, height };
    });
  }, [entry]);
  useEffect(() => {
    if (!near) return;
    const t = setTimeout(look, 300);
    return () => clearTimeout(t);
  }, [near, look]);

  const apply = ({ w, h }: { w: number; h: number }) => {
    const el = frame.current!;
    const full = el.parentElement!.clientWidth;
    const now = Math.round(Math.min(full, Math.max(Math.min(MIN, full), w)));
    el.style.width = now >= full ? "" : `${now}px`;
    setWidth(now >= full ? 0 : now);
    return { w: now, h };
  };
  const resetWidth = () => { if (frame.current) frame.current.style.width = ""; setWidth(0); };
  const handle = useDragSize({ read: () => ({ w: frame.current!.offsetWidth, h: 0 }), apply, reset: resetWidth });

  const byHeight = found.height > 0;
  const changed = s !== start || width > 0;
  const feel: FeelProps = {
    ...Object.fromEntries(CHIPS.filter((c) => c.value !== "quiet" && !s.on.includes(c.value)).map((c) => [c.value, false])),
    ...(s.on.includes("quiet") ? { quiet: true } : {}),
    ...(s.colour !== THEME ? { primaryColor: s.colour } : {}),
    ...(byHeight ? (s.still ? { scale: "static" as const } : {}) : s.size && s.size !== 100 ? { scale: s.size / 100 } : {}),
  };
  // On these the root is the control itself, so a class name is all it takes.
  const tall = byHeight && s.size && s.size !== found.height && /\/(buttons|status|data-display)\//.test(entry.files[0]) ? ` className="h-[${s.size}px]!"` : "";
  // Kiln stops growing where something would leave its box; say so when it does.
  useEffect(() => {
    const t = setTimeout(() => {
      const el = demo.current?.parentElement;
      setHeld(el?.dataset.kZoom === "held" ? Math.round(Number(el.style.zoom) * 100) : 0);
    }, 200);
    return () => clearTimeout(t);
  }, [s.size, width]);
  const code = `<${name}${tall}${Object.entries(feel).map(([k, v]) => (v === true ? ` ${k}` : typeof v === "string" ? ` ${k}="${v}"` : ` ${k}={${v}}`)).join("")} />`;

  return (
    <div>
      <div ref={frame} className="relative max-w-full">
        <Feel {...feel}>
          <div ref={demo} className="@container" data-play-height={byHeight && s.size ? "" : undefined} style={byHeight && s.size ? ({ "--play-h": `${s.size}px` } as CSSProperties) : undefined}>{children}</div>
        </Feel>
        <div
          {...handle}
          role="slider"
          tabIndex={0}
          aria-label={`Width of the ${entry.name} preview`}
          aria-valuemin={MIN}
          aria-valuemax={1056}
          aria-valuenow={width || 1056}
          aria-valuetext={width ? `${width} pixels` : "Full width"}
          title="Drag to resize"
          className="group absolute inset-y-0 -right-3 z-10 my-auto grid h-16 w-6 cursor-ew-resize touch-none place-items-center rounded-full"
        >
          <span className="h-10 w-1.5 rounded-full bg-line-strong transition-colors group-hover:bg-accent" />
        </div>
      </div>

      <div ref={bar} role="group" aria-label={`${entry.name} playground`} onPointerEnter={look} onFocus={look} className="mt-2 min-h-[116px] rounded-card bg-raised p-4 max-sm:min-h-[210px]">
        {near && (
          <>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              {byHeight ? (
                <Slider className="w-44" label="Height" min={24} max={112} step={4} value={[s.size || found.height]} onChange={([size]) => set({ size })} format={(n) => `${n}px`} />
              ) : (
                <Slider className="w-44" label="Size" min={50} max={200} step={5} value={[s.size || 100]} onChange={([size]) => set({ size })} format={(n) => `${n}%`} />
              )}
              {byHeight && (
                <SegmentedControl size="sm" label="Text and icons" options={[{ value: "dynamic", label: "Dynamic" }, { value: "static", label: "Static" }]} value={s.still ? "static" : "dynamic"} onChange={(v) => set({ still: v === "static" })} />
              )}
              <ColorSwatches label="Primary colour" swatches={COLOURS} value={s.colour} onChange={(colour) => set({ colour })} />
              {found.chips.length > 0 && (
                <ChipFilter label="Feel" options={CHIPS.filter((c) => found.chips.includes(c.value))} value={s.on} onChange={(on) => set({ on })} />
              )}
            </div>
            <div className="mt-3 flex min-h-8 items-center gap-2">
              <code className="k-scroll min-w-0 overflow-x-auto whitespace-pre font-mono text-[0.8125rem]">{code}</code>
              <CopyButton value={code} label="Copy this line" />
              {changed && <IconButton size="sm" icon={<RotateCcw />} aria-label="Reset the playground" onClick={() => { setS(start); resetWidth(); }} />}
              {held > 0 && <span className="tabular shrink-0 text-xs text-muted">Held at {held}% to fit</span>}
              {width > 0 && <span className="tabular shrink-0 text-xs text-muted">{width}px wide</span>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
