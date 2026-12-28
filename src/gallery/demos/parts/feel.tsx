import { useState, type CSSProperties } from "react";
import { Play, Rocket, Volume2, VolumeX } from "lucide-react";
import { Stage } from "../../ui";
import { ScalePlay } from "../../ScalePlay";
import { Button } from "../../../kiln/components/buttons/Button";
import { ToggleButton } from "../../../kiln/components/buttons/ToggleButton";
import { CopyButton } from "../../../kiln/components/buttons/CopyButton";
import { Switch } from "../../../kiln/components/choice-controls/Switch";
import { Slider } from "../../../kiln/components/choice-controls/Slider";
import { ColorSwatches } from "../../../kiln/components/choice-controls/ColorSwatches";
import { SegmentedControl } from "../../../kiln/components/buttons/SegmentedControl";
import { TextField } from "../../../kiln/components/text-input/TextField";
import { Feel, type FeelProps } from "../../../kiln/feel";

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

const SWITCHES = [
  ["pressFeedback", "Press feedback"],
  ["successPulse", "Success pulse"],
  ["iconBlur", "Icon blur"],
  ["rubberBand", "Rubber band"],
] as const;

const COLOURS = [
  { value: "var(--k-btn-secondary)", name: "Theme colour", light: true },
  { value: "#0f766e", name: "Emerald City" },
  { value: "#b91c1c", name: "Red pill" },
  { value: "#facc15", name: "Yellow brick", light: true },
];

const CREW = ["Ripley", "Dallas", "Kane", "Lambert", "Parker", "Brett", "Ash", "Jonesy", "Hicks", "Newt", "Bishop", "Hudson"];

/** Every feel prop on live controls, with the one line that does it. */
export function FeelDemo() {
  const [off, setOff] = useState<Record<string, boolean>>({});
  const [quiet, setQuiet] = useState(false);
  const [colour, setColour] = useState(COLOURS[0].value);
  const [height, setHeight] = useState([48]);
  const [scale, setScale] = useState<"dynamic" | "static">("dynamic");
  const feel: FeelProps = {
    ...Object.fromEntries(SWITCHES.filter(([k]) => off[k]).map(([k]) => [k, false])),
    ...(quiet ? { quiet } : {}),
    ...(colour !== COLOURS[0].value ? { primaryColor: colour } : {}),
    ...(scale === "static" ? { scale } : {}),
  };
  const code = `<Button${Object.entries(feel).map(([k, v]) => (v === true ? ` ${k}` : typeof v === "string" ? ` ${k}="${v}"` : ` ${k}={${v}}`)).join("")}>Engage</Button>`;
  return (
    <Stage align="start" className="flex-col gap-8">
      <ScalePlay />
      <div className="grid grid-cols-1 w-full gap-8 @4xl:grid-cols-[15rem_minmax(0,1fr)]">
        <div className="flex flex-col gap-4">
          {SWITCHES.map(([k, label]) => (
            <Switch key={k} label={label} checked={!off[k]} onCheckedChange={(on) => setOff((o) => ({ ...o, [k]: !on }))} />
          ))}
          <Switch label="Quiet" checked={quiet} onCheckedChange={setQuiet} />
          <ColorSwatches label="Primary colour" swatches={COLOURS} value={colour} onChange={setColour} />
          <SegmentedControl size="sm" aria-label="Scale" options={[{ value: "dynamic", label: "Dynamic" }, { value: "static", label: "Static" }]} value={scale} onChange={(v) => setScale(v as "dynamic" | "static")} />
          <Slider label="Control height" min={32} max={96} step={4} value={height} onChange={setHeight} format={(n) => `${n}px`} />
        </div>

        <Feel {...feel}>
          <div className="flex min-w-0 flex-col gap-5 rounded-card bg-surface p-5" style={{ "--field-h": `${height[0]}px` } as CSSProperties}>
            <div className="flex flex-wrap items-center gap-3">
              <Button style={{ height: height[0] }} leading={<Rocket />} onClick={() => wait(700)}>Engage</Button>
              <Button variant="secondary" onClick={() => wait(60)}>Quick save</Button>
              <ToggleButton aria-label="Mute the bridge" icon={<Volume2 />} pressedIcon={<VolumeX />} />
              <CopyButton value="NCC-1701" showLabel />
            </div>
            <TextField aria-label="Captain's log" placeholder="Captain's log, stardate…" boxClassName="h-(--field-h)!" leading={<Play />} />
            <ul className="k-scroll h-40 overflow-y-auto rounded-card border border-line" tabIndex={0} aria-label="Nostromo and Sulaco crew">
              {CREW.map((name) => <li key={name} className="border-b border-line px-4 py-2.5 text-sm last:border-b-0">{name}</li>)}
            </ul>
          </div>
        </Feel>
      </div>
      <code className="block w-full break-words rounded-control bg-surface px-3 py-2.5 font-mono text-[0.8125rem]">{code}</code>
    </Stage>
  );
}
