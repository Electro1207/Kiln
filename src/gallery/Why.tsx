/* Gallery-only: "Why Kiln". Every claim on it is a live component to try, or a number counted from the
   code (categories, the generated docs, the smoke test's pages), so none of it can go stale. */
import { useState, type ReactNode } from "react";
import { ArrowRight, Rocket } from "lucide-react";
import { Button } from "../kiln/components/buttons/Button";
import { CopyButton } from "../kiln/components/buttons/CopyButton";
import { Accordion } from "../kiln/components/wayfinding/Accordion";
import { Slider } from "../kiln/components/choice-controls/Slider";
import { ThemeToggle } from "../kiln/components/primitives/ThemeToggle";
import { cn } from "../kiln/cn";
import { Feel } from "../kiln/feel";
import { ScalePlay } from "./ScalePlay";
import { SiteColorway } from "./Overview";
import { GitHubMark } from "./GitHubMark";
import { categories } from "./registry";
import { KILN_PACKAGE, KILN_REPO, KILN_SITE } from "./site";
import counts from "./docs/counts.json";
import type { Route } from "./useRoute";

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));
const INSTALL = `npm i ${KILN_PACKAGE} motion lucide-react`;
const total = categories.reduce((n, c) => n + c.entries.length, 0);

const BY_HAND = `function SaveButton({ save }) {
  const [state, setState] = useState("idle");
  const timer = useRef();
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      clearTimeout(timer.current);
    };
  }, []);

  async function run() {
    if (state === "pending") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("pending"), 150);
    try {
      await save();
      clearTimeout(timer.current);
      if (!mounted.current) return;
      setState("success");
      timer.current = setTimeout(() => setState("idle"), 1200);
    } catch (error) {
      clearTimeout(timer.current);
      if (mounted.current) setState("idle");
      throw error;
    }
  }

  return (
    <button
      onClick={run}
      aria-busy={state === "pending"}
      className="save"
      data-state={state}
    >
      <span className="label">Save</span>
      <Spinner className="spinner" />
      <Tick className="tick" />
      <span role="status" className="sr-only">
        {state === "success" ? "Saved" : ""}
      </span>
    </button>
  );
}`;
const WITH_KILN = `<Button onClick={save}>Save</Button>`;
const lines = BY_HAND.split("\n").length;

const FELLOWSHIP = ["Frodo", "Sam", "Merry", "Pippin", "Gandalf", "Aragorn", "Legolas", "Gimli", "Boromir"];

const QUESTIONS = [
  { id: "free", title: "Is all of it free?", content: "Yes. There is no Pro tier and no paid part. The code is MIT licensed, so you can use it in client work and in products you sell." },
  { id: "own", title: "Do I own the code?", content: "If you want to. Copy one component in with the shadcn CLI and it is yours to edit, or install the npm package and get updates. Both come from the same release." },
  { id: "slow", title: "Will the motion slow my page down?", content: "It is built not to. Movement uses transform and opacity, loops stop off screen, and a slow device gets cheaper versions of the few costly effects. One set of listeners runs the press and the rubber band for the whole page." },
  { id: "look", title: "Will my product look like everyone else's?", content: "Not unless you leave it as it is. Give a theme three colours and every token is worked out from them, or colour one component with primaryColor. The Theme studio writes the file for you." },
  { id: "fit", title: "Does it work on phones and tablets?", content: "Yes. Most layouts follow the box a component is in, not the window, so the same component works in a phone screen, a split view or a sidebar. A test resizes every preview and fails if anything pokes out of its box. It is for the web: React in a browser or a web view, not React Native." },
  { id: "not", title: "When is Kiln the wrong choice?", content: "When you aren't on React 19 and Tailwind CSS v4: it needs both. And if you want unstyled parts to design from nothing, a headless library will suit you better." },
];

function Tile({ className, children, label }: { className?: string; children: ReactNode; label: string }) {
  return <section aria-labelledby={label} className={cn("overflow-hidden rounded-card p-6 md:p-10", className)}>{children}</section>;
}
const h2 = "text-[clamp(30px,4vw,56px)] font-medium leading-[1.03] tracking-[-0.03em]";

function EdgeList({ name, band }: { name: string; band: boolean }) {
  return (
    <div className="min-w-0 flex-1">
      <p className="mb-3 text-base font-medium">{name}</p>
      <Feel rubberBand={band}>
        <ul tabIndex={0} aria-label={`${name}: the Fellowship`} className="k-scroll h-56 overflow-y-auto overscroll-contain rounded-card bg-surface">
          {FELLOWSHIP.map((n) => <li key={n} className="px-5 py-3 text-base">{n}</li>)}
        </ul>
      </Feel>
    </div>
  );
}

export function Why({ onNavigate }: { onNavigate: (r: Route) => void }) {
  const [height, setHeight] = useState([72]);
  return (
    <div className="space-y-2">
      <section aria-labelledby="why-title" className="dark grid gap-10 overflow-hidden rounded-card bg-ground p-6 text-ink md:min-h-[560px] md:grid-cols-12 md:p-10">
        <div className="flex flex-col justify-between gap-10 md:col-span-7">
          <div>
            <h1 id="why-title" className="text-[clamp(40px,5.6vw,92px)] font-medium leading-[0.95] tracking-[-0.045em]">Interfaces that <span className="whitespace-nowrap">push back</span></h1>
            <p className="mt-8 max-w-[34ch] text-xl leading-snug">
              Kiln is {total} React components that press, stretch and confirm like real things. All free, with no Pro tier.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="lg" onClick={() => onNavigate({ page: "category", category: "buttons" })} trailing={<ArrowRight />}>Browse the components</Button>
            <CopyButton value={INSTALL} label="Copy the install command" copiedLabel="Copied to clipboard" showLabel className="h-12 px-4" />
          </div>
        </div>
        <div className="flex flex-col justify-between gap-8 rounded-card bg-raised p-6 md:col-span-5">
          <div className="grid min-h-44 flex-1 place-items-center">
            <Button style={{ height: height[0] }} leading={<Rocket />} onClick={() => wait(900)}>Launch</Button>
          </div>
          <Slider label="Button height" min={40} max={112} step={4} value={height} onChange={setHeight} format={(n) => `${n}px`} />
        </div>
      </section>

      <Tile label="scale-title" className="bg-surface">
        <h2 id="scale-title" className={h2}>Fits the box, not the screen</h2>
        <p className="mb-8 mt-4 max-w-[56ch] text-lg">Pull the corner. Make a control bigger and its text and icon grow with it, and never spill out. Cards and sections rearrange by the width of their own box, so they work in a sidebar as well as on a phone. Prefer to set the sizes yourself? One prop, <code className="font-mono text-[0.9em]">scale="static"</code>, leaves them alone.</p>
        <ScalePlay />
      </Tile>

      <Tile label="line-title" className="bg-raised">
        <h2 id="line-title" className={h2}>{lines} lines, or one</h2>
        <p className="mt-4 max-w-[56ch] text-lg">A save button that waits, ticks, recovers from an error and tells a screen reader. First comes the React for it, before any styling. Then comes Kiln.</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <pre tabIndex={0} aria-label="The button written by hand" className="k-scroll h-80 overflow-auto rounded-card bg-surface p-5 font-mono text-[13px] leading-relaxed">{BY_HAND}</pre>
          <div className="flex flex-col justify-between gap-8 rounded-card bg-surface p-5">
            <pre className="whitespace-pre-wrap font-mono text-[15px] leading-relaxed">{WITH_KILN}</pre>
            <div className="grid flex-1 place-items-center"><Button size="lg" onClick={() => wait(900)}>Save</Button></div>
            <p className="text-base">Less to write, less to review, and fewer tokens when an AI agent writes it for you.</p>
          </div>
        </div>
      </Tile>

      <Tile label="edge-title" className="grid gap-8 bg-accent-soft md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 id="edge-title" className={h2}>Reach the end</h2>
          <p className="mt-4 max-w-[38ch] text-lg">Scroll both lists past their last name. One stops dead. The other gives a little and springs back, so you know it heard you.</p>
          <p className="mt-4 max-w-[38ch] text-muted">Macs, iPhones and iPads already do this, so there Kiln leaves it to the system.</p>
        </div>
        <div className="flex gap-4 md:col-span-7">
          <EdgeList name="Hard stop" band={false} />
          <EdgeList name="Kiln" band />
        </div>
      </Tile>

      <div className="grid gap-2 md:grid-cols-12">
        <Tile label="ink-title" className="flex flex-col justify-between gap-12 bg-btn-primary text-btn-primary-ink md:col-span-7">
          <div>
            <h2 id="ink-title" className={h2}>Themes land like ink</h2>
            <p className="mt-4 max-w-[40ch] text-lg">Pick a colour and it spreads from under your finger. A whole theme is three colours; Kiln works out the rest and keeps button text readable.</p>
          </div>
          <SiteColorway />
        </Tile>
        <Tile label="dark-title" className="flex flex-col justify-between gap-12 bg-raised md:col-span-5">
          <div>
            <h2 id="dark-title" className={h2}>Dark, by design</h2>
            <p className="mt-4 max-w-[34ch] text-lg">Every component is drawn for both modes. Drop the ink and look.</p>
          </div>
          <div className="[&_button]:size-16 [&_button]:bg-surface [&_svg]:size-7!"><ThemeToggle /></div>
        </Tile>
      </div>

      <Tile label="proof-title" className="bg-surface">
        <h2 id="proof-title" className={h2}>Counted, not claimed</h2>
        <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
          {[
            [String(total), "components and foundations, in the gallery and in the package"],
            [counts.props.toLocaleString("en-US"), "props listed with their types, from the source itself"],
            [String(categories.length * 3), "browser checks of the gallery: light, dark and phone width"],
            ["$0", "for all of it, in anything you build, under MIT"],
          ].map(([n, what]) => (
            <div key={what} className="flex flex-col-reverse justify-end gap-3">
              <dt className="max-w-[26ch] text-base">{what}</dt>
              <dd className="text-[clamp(40px,6vw,84px)] font-medium leading-none tracking-[-0.04em] tabular">{n}</dd>
            </div>
          ))}
        </dl>
      </Tile>

      <div className="grid gap-2 md:grid-cols-12">
        <Tile label="people-title" className="bg-raised md:col-span-6">
          <h2 id="people-title" className={h2}>Open to everyone</h2>
          <p className="mt-4 text-lg">People can tune the page to themselves: thirteen features in ten profiles, from larger text and calmer motion to colour-safe charts. You can add support to one component with a single prop, and you can never switch off what someone chose.</p>
          <Button variant="secondary" className="mt-8" onClick={() => onNavigate({ page: "category", category: "accessibility" })}>See the accessibility tools</Button>
        </Tile>
        <Tile label="agent-title" className="dark bg-ground text-ink md:col-span-6">
          <h2 id="agent-title" className={h2}>Ready for your agent</h2>
          <p className="mt-4 text-lg">Kiln ships with a guide that AI coding agents read before they write. The same nine props work on every component, so there is less to look up and less to get wrong.</p>
          <ul className="mt-6 space-y-3 text-lg">
            <li><a className="underline decoration-line-strong underline-offset-4 hover:decoration-ink" href={`${KILN_REPO}/blob/main/src/kiln/CLAUDE.md`} target="_blank" rel="noreferrer">The agent guide</a></li>
            <li><a className="underline decoration-line-strong underline-offset-4 hover:decoration-ink" href={`${KILN_SITE}/llms.txt`} target="_blank" rel="noreferrer">llms.txt, the whole library as text</a></li>
            <li><a className="underline decoration-line-strong underline-offset-4 hover:decoration-ink" href={`${KILN_SITE}/r/registry.json`} target="_blank" rel="noreferrer">The shadcn registry</a></li>
          </ul>
        </Tile>
      </div>

      <Tile label="ask-title" className="grid gap-8 bg-surface md:grid-cols-12">
        <h2 id="ask-title" className={cn(h2, "md:col-span-4")}>Fair questions</h2>
        <div className="md:col-span-8"><Accordion items={QUESTIONS} defaultOpen={["free"]} /></div>
      </Tile>

      <Tile label="start-title" className="flex flex-col gap-8 bg-btn-primary text-btn-primary-ink md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="start-title" className="text-[clamp(40px,6.4vw,92px)] font-medium leading-[0.95] tracking-[-0.04em]">Fire it up</h2>
          <p className="mt-5 max-w-[44ch] text-lg">Install it, build one screen, and see how it feels. If it earns a place, a star on GitHub helps the next person find it.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <CopyButton value={INSTALL} label="Copy the install command" copiedLabel="Copied to clipboard" showLabel className="h-12 bg-surface px-5 text-ink" />
          <Button size="lg" variant="ghost" href={KILN_REPO} external leading={<GitHubMark className="size-4" />} className="text-btn-primary-ink! hover:bg-btn-primary-hover!">Star on GitHub</Button>
        </div>
      </Tile>
    </div>
  );
}
