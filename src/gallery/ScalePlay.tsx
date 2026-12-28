/* Gallery-only: dynamic scaling to try by hand. One corner resizes the same component twice, once with
   `scale="dynamic"` and once with `scale="static"`. */
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Bell, Rocket, Search } from "lucide-react";
import { Button } from "../kiln/components/buttons/Button";
import { IconButton } from "../kiln/components/buttons/IconButton";
import { SegmentedControl } from "../kiln/components/buttons/SegmentedControl";
import { Badge } from "../kiln/components/status/Badge";
import { TextField } from "../kiln/components/text-input/TextField";
import { Feel } from "../kiln/feel";
import { useDragSize } from "./dragSize";

type Kind = "button" | "field" | "icon" | "badge";
const BOX = { width: "var(--w)", height: "var(--h)" } as CSSProperties;
const KINDS: Record<Kind, { label: string; min: [number, number]; max: [number, number]; start: [number, number]; square?: boolean; show: () => ReactNode }> = {
  button: { label: "Button", min: [96, 28], max: [440, 120], start: [260, 72], show: () => <Button style={BOX} leading={<Rocket />}>Make it so</Button> },
  field: { label: "Field", min: [140, 28], max: [440, 104], start: [300, 64], show: () => <TextField aria-label="Search the archives" placeholder="Search the archives" leading={<Search />} containerClassName="w-(--w)" boxClassName="h-(--h)!" /> },
  icon: { label: "Icon", min: [28, 28], max: [128, 128], start: [88, 88], square: true, show: () => <IconButton variant="soft" aria-label="Alerts" icon={<Bell />} className="size-(--h)!" /> },
  badge: { label: "Badge", min: [64, 20], max: [320, 88], start: [150, 52], show: () => <Badge tone="positive" className="h-(--h)! w-(--w)! justify-center">In orbit</Badge> },
};
const OPTIONS = (Object.keys(KINDS) as Kind[]).map((value) => ({ value, label: KINDS[value].label }));
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export function ScalePlay() {
  const [kind, setKind] = useState<Kind>("button");
  const k = KINDS[kind];
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const size = useRef<HTMLOutputElement>(null);
  const at = useRef({ w: k.start[0], h: k.start[1] });

  const write = (kindNow: Kind, w: number, h: number) => {
    const { min, max, square } = KINDS[kindNow];
    const room = (stage.current?.clientWidth ?? 480) - 48;
    let nw = Math.round(clamp(w, min[0], Math.min(max[0], room)));
    let nh = Math.round(clamp(h, min[1], max[1]));
    if (square) nw = nh = Math.round(clamp(Math.max(w, h), min[0], Math.min(max[0], room)));
    at.current = { w: nw, h: nh };
    root.current?.style.setProperty("--w", `${nw}px`);
    root.current?.style.setProperty("--h", `${nh}px`);
    if (size.current) size.current.textContent = `${nw} × ${nh}px`;
    return at.current;
  };
  const reset = () => void write(kind, ...k.start);
  const handle = useDragSize({ read: () => at.current, apply: ({ w, h }) => write(kind, w, h), reset });

  return (
    <div ref={root} className="w-full" style={{ "--w": `${KINDS.button.start[0]}px`, "--h": `${KINDS.button.start[1]}px` } as CSSProperties}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl size="sm" label="Component to resize" options={OPTIONS} value={kind} onChange={(v) => { setKind(v); write(v, ...KINDS[v].start); }} />
        <output ref={size} className="tabular text-sm">{`${KINDS.button.start[0]} × ${KINDS.button.start[1]}px`}</output>
      </div>
      <div className="grid gap-2 md:grid-cols-2">
        {(["dynamic", "static"] as const).map((scale, i) => (
          <div key={scale} ref={i ? undefined : stage} className="flex min-w-0 flex-col rounded-card bg-ground p-4">
            <p className="text-sm font-medium">{i ? <>Static: <code className="font-mono text-[0.92em]">scale="static"</code></> : "Dynamic, the default"}</p>
            <div className="grid h-44 place-items-center">
              <div className="relative">
                <Feel scale={scale}>{k.show()}</Feel>
                {!i && (
                  <button
                    type="button"
                    {...handle}
                    aria-label="Resize both: drag, or use the arrow keys"
                    className="absolute -bottom-5 -right-5 grid size-10 cursor-nwse-resize touch-none place-items-center rounded-full"
                  >
                    <span className="size-4 rounded-full border-[3px] border-surface bg-accent" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
