import { useState } from "react";
import { Mountain, Pickaxe, Wind } from "lucide-react";
import { Stage, Variant, Btn } from "../../ui";
import { Card, CardHeader, InteractiveCard, MediaCard } from "../../../kiln/components/cards/Card";
import { ExpandableCards } from "../../../kiln/components/cards/ExpandableCard";
import { BillingToggle, PricingCard, type Billing } from "../../../kiln/components/cards/PricingCard";
import { Carousel } from "../../../kiln/components/media/Carousel";
import { Marquee } from "../../../kiln/components/media/Marquee";
import { Separator } from "../../../kiln/components/primitives/Separator";
import { AspectImage } from "../../../kiln/components/primitives/AspectImage";
import { Masonry } from "../../../kiln/components/media/Masonry";
import { Hero } from "../../../kiln/components/marketing/Hero";
import { FeatureSplit } from "../../../kiln/components/marketing/FeatureSplit";
import { Footer } from "../../../kiln/components/marketing/Footer";
import { PoweredByKiln } from "../../../kiln/components/marketing/PoweredByKiln";
import { Stat } from "../../../kiln/components/data-display/Stat";
import { BarChart } from "../../../kiln/components/charts/BarChart";
import { Button } from "../../../kiln/components/buttons/Button";
import { Dialog } from "../../../kiln/components/overlays/Dialog";

// Sample photographs, CC0, kept in public/demo/photos (sources in its credits.json and CREDITS.md).
const PHOTOS: Record<string, string> = {
  "second-breakfast": "breakfast", "eleventy-first": "fireworks", "road-to-bree": "snowy-mountains",
  "ark-covenant": "misty-valley", "cross-coronado": "waterfall", "holy-grail": "hill-ruins",
  "bag-end-door": "round-door", "green-dragon": "pub", rivendell: "forest-stream", weathertop: "hill-ruins",
  "moria-gate": "carved-door", "minas-tirith": "white-city", "mount-doom": "conifers-snow", "mount-doom-tiny": "conifers-snow-tiny",
  "hobbiton-press": "green-hills", "thrors-map": "map",
};
const SHIRE = ["green-hills", "forest-stream", "round-door", "waterfall", "breakfast", "misty-valley", "pub", "white-city", "snowy-mountains"];
const pic = (seed: string) => `${import.meta.env.BASE_URL}demo/photos/${PHOTOS[seed] ?? SHIRE[Number(seed.split("-").pop()) % SHIRE.length] ?? "green-hills"}.webp`;
const ALT = "Sample photograph";

export function CardDemo() {
  const used = 68.4, total = 100;
  return (
    <Stage>
      <Card className="w-full max-w-md">
        <CardHeader
          title="Cargo hold"
          description="Millennium Falcon, YT-1300 light freighter."
          action={<Btn size="sm" variant="secondary">Jettison</Btn>}
        />
        <div className="mt-6 flex items-baseline justify-between">
          <span className="tabular text-[28px] text-ink">{used} t</span>
          <span className="tabular text-sm text-muted">of {total} t</span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-active" role="meter" aria-valuenow={used} aria-valuemin={0} aria-valuemax={total} aria-label="Cargo hold used">
          <div className="h-full rounded-full bg-accent" style={{ width: `${(used / total) * 100}%` }} />
        </div>
        <dl className="mt-5 grid grid-cols-3 gap-3 text-sm">
          {[["Coaxium", "41.2 t"], ["Spare parts", "19.8 t"], ["Other", "7.4 t"]].map(([k, v]) => (
            <div key={k}>
              <dt className="text-muted">{k}</dt>
              <dd className="tabular text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </Stage>
  );
}

const STORIES = [
  { seed: "second-breakfast", meta: "Hobbiton · 6 min read", title: "Second breakfast, explained", body: "“What about elevenses? Luncheon? Afternoon tea? Dinner? Supper?”" },
  { seed: "eleventy-first", meta: "Bag End · 4 min read", title: "Notes from an eleventy-first birthday", body: "Fireworks by Gandalf, a dragon that flew too low, and one guest who vanished." },
  { seed: "road-to-bree", meta: "The East Road · 3 min read", title: "The long way to Bree", body: "“Short cuts make long delays.”" },
];

export function MediaCardDemo() {
  const [story, setStory] = useState<(typeof STORIES)[number] | null>(null);
  return (
    <Stage>
      <Dialog
        open={!!story}
        onOpenChange={(o) => !o && setStory(null)}
        title={story?.title ?? ""}
        description={story?.meta}
        footer={<Button onClick={() => setStory(null)}>Back to the Shire</Button>}
      >
        {story && (
          <div className="space-y-3">
            <img src={pic(story.seed)} alt={ALT} width={640} height={480} className="aspect-[4/3] w-full rounded-control object-cover" />
            <p className="text-sm text-ink">{story.body}</p>
          </div>
        )}
      </Dialog>
      <div className="grid grid-cols-1 w-full gap-4 @xl:grid-cols-2 @4xl:grid-cols-3">
        {STORIES.map((s) => (
          <MediaCard key={s.seed} onClick={() => setStory(s)} image={pic(s.seed)} alt={ALT} meta={s.meta} title={s.title}>
            {s.body}
          </MediaCard>
        ))}
      </div>
    </Stage>
  );
}

export function InteractiveCardDemo() {
  const [pick, setPick] = useState("caradhras");
  const opts = [
    { id: "rohan", icon: <Wind />, title: "The Gap of Rohan", description: "Long and open, and within sight of Isengard." },
    { id: "caradhras", icon: <Mountain />, title: "The pass of Caradhras", description: "Over the mountain, through the snow." },
    { id: "moria", icon: <Pickaxe />, title: "The Mines of Moria", description: "Under the mountain. Balin will give us a royal welcome." },
  ];
  return (
    <Stage>
      <div className="flex w-full max-w-md flex-col gap-3" role="group" aria-label="The road to Mordor">
        {opts.map((o) => (
          <InteractiveCard key={o.id} leading={o.icon} title={o.title} description={o.description} selected={pick === o.id} onClick={() => setPick(o.id)} />
        ))}
      </div>
    </Stage>
  );
}

export function StatCardDemo() {
  return (
    <Stage>
      <div className="grid grid-cols-1 w-full gap-4 @2xl:grid-cols-[1fr_1.4fr]">
        <Card className="flex flex-col justify-between gap-6">
          <Stat label="Dinosaurs counted" value={244} delta={244 / 238 - 1} invert note="238 expected" />
          <Stat label="Fence charge" value={10000} note="volts, every paddock" />
        </Card>
        <Card>
          <CardHeader title="Hatchlings per week" description="Isla Nublar, last eight weeks" />
          <BarChart
            className="mt-4"
            height={150}
            title="Hatchlings per week on Isla Nublar, last eight weeks"
            data={[2, 3, 1, 4, 5, 3, 6, 4].map((v, i) => ({ label: `W${17 + i}`, value: v }))}
          />
        </Card>
      </div>
    </Stage>
  );
}

export function ExpandableDemo() {
  return (
    <Stage>
      <ExpandableCards
        items={[
          {
            id: "ark",
            title: "The Ark of the Covenant",
            meta: "Tanis, Egypt · 1936",
            image: pic("ark-covenant"),
            alt: ALT,
            detail: (
              <div className="flex flex-col gap-3">
                <p>Found in the Well of Souls by Dr. Henry Jones Jr. while a rival dig searched the wrong part of the city.</p>
                <p className="text-muted">“They're digging in the wrong place.”</p>
                <dl className="grid grid-cols-3 gap-3 text-[13px]">
                  <div><dt className="text-muted">Found</dt><dd>Well of Souls</dd></div>
                  <div><dt className="text-muted">Stored</dt><dd className="tabular">Crate 9906753</dd></div>
                  <div><dt className="text-muted">Opened</dt><dd>Once. Badly.</dd></div>
                </dl>
              </div>
            ),
          },
          {
            id: "coronado",
            title: "The Cross of Coronado",
            meta: "Utah · 1912",
            image: pic("cross-coronado"),
            alt: ALT,
            detail: <p>Taken back from treasure hunters by a thirteen-year-old scout, lost the same night, recovered off the Portuguese coast in 1938. “It belongs in a museum!”</p>,
          },
          {
            id: "grail",
            title: "The Holy Grail",
            meta: "Canyon of the Crescent Moon · 1938",
            image: pic("holy-grail"),
            alt: ALT,
            detail: <p>Guarded by a knight for seven hundred years and chosen from a table of decoys. Of one visitor: “He chose… poorly.” Of the next: “You have chosen wisely.”</p>,
          },
        ]}
      />
    </Stage>
  );
}

export function PricingDemo() {
  const [billing, setBilling] = useState<Billing>("yearly");
  return (
    <Stage className="flex-col items-stretch">
      <div className="self-center">
        <BillingToggle value={billing} onChange={setBilling} saving="Save up to 20%" />
      </div>
      <div className="grid grid-cols-1 w-full gap-4 @4xl:grid-cols-3">
        <PricingCard
          name="Apartment"
          description="For one floor that goes bump in the night."
          price={{ monthly: 0, yearly: 0 }}
          billing={billing}
          features={["One PKE inspection a year", "Call-out within 48 hours", "Slime clean-up advice"]}
          cta="Start free"
        />
        <PricingCard
          name="Brownstone"
          description="For a house with history, and guests who never left."
          price={{ monthly: 24, yearly: 19 }}
          billing={billing}
          featured
          features={["Unlimited inspections", "Class 1 to 5 captures", "Call-out within 12 hours", "Ecto-1 priority dispatch"]}
          cta="Choose Brownstone"
        />
        <PricingCard
          name="High-rise"
          description="For buildings with a temple on the roof."
          price={{ monthly: 64, yearly: 52 }}
          billing={billing}
          features={["Everything in Brownstone", "Rooftop temple cover", "Containment unit storage", "A dedicated team of four"]}
          cta="Choose High-rise"
        />
      </div>
    </Stage>
  );
}

const PLACES = [
  { seed: "bag-end-door", title: "Bag End", note: "No admittance except on party business" },
  { seed: "green-dragon", title: "The Green Dragon", note: "Bywater's finest ale" },
  { seed: "rivendell", title: "Rivendell", note: "The Last Homely House" },
  { seed: "weathertop", title: "Weathertop", note: "Amon Sûl, on the Great East Road" },
  { seed: "moria-gate", title: "The Doors of Durin", note: "Speak, friend, and enter" },
  { seed: "minas-tirith", title: "Minas Tirith", note: "The White City" },
];

const placeSlides = () =>
  PLACES.map((s) => (
    <figure className="flex flex-col gap-2" key={s.seed}>
      <div className="aspect-[4/3] overflow-hidden rounded-card bg-active">
        <img decoding="async" src={pic(s.seed)} alt={ALT} width={800} height={600} draggable={false} className="size-full object-cover" />
      </div>
      <figcaption className="flex items-baseline justify-between gap-3 text-sm">
        <span className="shrink-0 whitespace-nowrap font-medium text-ink">{s.title}</span>
        <span className="min-w-0 truncate text-muted">{s.note}</span>
      </figcaption>
    </figure>
  ));

export function CarouselDemo() {
  return (
    <Stage className="flex-col flex-nowrap items-stretch gap-10">
      <div className="flex min-w-0 flex-col gap-3">
        <span className="text-xs text-muted">Drag, flick or use the arrows</span>
        <Carousel label="Places in Middle-earth" slides={placeSlides()} />
      </div>
      <div className="flex min-w-0 flex-col gap-3">
        <span className="text-xs text-muted">Autoplay every 4 seconds: it stops on hover and focus, has a pause button, and stays still under calm</span>
        <Carousel label="More places in Middle-earth, advancing on its own" slides={placeSlides().reverse()} autoPlay={4000} />
      </div>
    </Stage>
  );
}

const PLANETS = ["Tatooine", "Hoth", "Dagobah", "Bespin", "Endor", "Naboo", "Coruscant", "Kashyyyk", "Mustafar", "Scarif", "Jakku", "Yavin 4"];

export function MarqueeDemo() {
  return (
    <Stage className="flex-col items-stretch gap-6 overflow-hidden">
      <Marquee label="Planets of a galaxy far, far away" speed={36}>
        {PLANETS.map((p) => (
          <span key={p} className="whitespace-nowrap text-[28px] font-medium tracking-tight text-ink">{p}</span>
        ))}
      </Marquee>
      <Marquee label="The same planets, the other way" speed={-24} gap={12}>
        {PLANETS.map((p) => (
          <span key={p} className="whitespace-nowrap rounded-full bg-surface px-4 py-2 text-sm text-muted">{p}</span>
        ))}
      </Marquee>
      <span className="text-center text-xs text-muted">Hover to ease it to a stop.</span>
    </Stage>
  );
}

export function SeparatorDemo() {
  return (
    <Stage className="flex-col items-stretch">
      <div className="mx-auto flex w-full max-w-sm flex-col gap-6">
        <Variant label="Plain">
          <Separator />
        </Variant>
        <Variant label="With a label" className="[&>div]:block">
          <Separator label="or sign in with the Force" />
        </Variant>
        <Variant label="Vertical, between inline items">
          <span className="text-sm text-ink">Edit</span>
          <Separator orientation="vertical" />
          <span className="text-sm text-ink">Duplicate</span>
          <Separator orientation="vertical" />
          <span className="text-sm text-negative">Delete</span>
        </Variant>
      </div>
    </Stage>
  );
}

export function ImageDemo() {
  const [n, setN] = useState(0);
  return (
    <Stage className="flex-col">
      <div className="w-full max-w-xl">
        <AspectImage
          key={n}
          src={`${pic("mount-doom")}?v=${n}`}
          placeholder={pic("mount-doom-tiny")}
          alt={ALT}
          ratio={16 / 9}
          caption="Space is reserved before the picture arrives, so nothing below it moves."
        />
      </div>
      <Button size="sm" variant="secondary" onClick={() => setN((v) => v + 1)}>Load again</Button>
    </Stage>
  );
}

export function MasonryDemo() {
  const sizes = [[600, 800], [600, 420], [600, 600], [600, 900], [600, 450], [600, 700], [600, 520], [600, 820], [600, 400]];
  return (
    <Stage align="start">
      <Masonry items={sizes.map(([w, h], i) => ({ id: `m${i}`, src: pic(`shire-${i}`), alt: ALT, width: w, height: h }))} />
    </Stage>
  );
}

export function HeroDemo() {
  return (
    <Stage className="bg-surface @xl:p-10">
      <Hero
        headingLevel={2}
        title="Printed in the Shire"
        lead="The Bag End Press prints maps, party invitations and second-breakfast menus, in runs from 50 copies."
        actions={
          <>
            <Btn size="lg">Order invitations</Btn>
            <Btn size="lg" variant="ghost">See the maps</Btn>
          </>
        }
        aside="Open every day, after second breakfast."
        image={{ src: pic("hobbiton-press"), alt: ALT, width: 900, height: 1125 }}
      />
    </Stage>
  );
}

export function FeatureDemo() {
  const [rev, setRev] = useState(false);
  return (
    <Stage className="flex-col items-stretch bg-surface @xl:p-10">
      <FeatureSplit
        key={String(rev)}
        reverse={rev}
        title="Every map inked by hand"
        body="Like Thrór's map, each one carries moon-letters you can only read in the right light. We print in two passes: the map in black, the runes in pale silver."
        points={[
          { title: "From 50 copies", text: "Enough for a long-expected party." },
          { title: "Shire paper", text: "Made at the mill in Hobbiton." },
          { title: "Ready in a fortnight", text: "Sooner, if a wizard asks." },
          { title: "Sent by post", text: "As far as Bree, and beyond." },
        ]}
        image={{ src: pic("thrors-map"), alt: ALT, width: 1000, height: 800 }}
      />
      <Button size="sm" variant="ghost" className="self-start" onClick={() => setRev((r) => !r)}>Swap sides</Button>
    </Stage>
  );
}

export function FooterDemo() {
  return (
    <Stage className="p-0 @xl:p-0">
      <Footer
        name="Bag End"
        details={
          <>
            The Bag End Press: maps, invitations and menus for hobbits and their guests.
            <br />
            Bag End, Bagshot Row, Hobbiton, the Shire
            <br />
            hello@bagend.example
          </>
        }
        columns={[
          { title: "Press", links: [{ label: "Maps", href: "#/_/masonry" }, { label: "Invitations", href: "#/_/carousel" }, { label: "Menus", href: "#/_/marquee" }, { label: "Prices", href: "#/_/hero" }] },
          { title: "Visit", links: [{ label: "Find us", href: "#/_/feature-split" }, { label: "Opening hours", href: "#/_/aspect-image" }, { label: "Printing classes", href: "#/_/stat-card" }, { label: "Closed on Highdays" }] },
          { title: "Elsewhere", links: [{ label: "Newsletter", href: "#/_/interactive-card" }, { label: "Green Dragon noticeboard", href: "#/_/expandable-card" }, { label: "Email", href: "#/_/separator" }, { label: "Bag End, on Wikipedia", href: "https://en.wikipedia.org/wiki/Bag_End", external: true }] },
        ]}
        legal="© 2026 Bag End Press. No admittance except on party business."
        credit={<PoweredByKiln />}
      />
    </Stage>
  );
}

export function PoweredByKilnDemo() {
  return (
    <Stage className="flex-col gap-6">
      <Variant label="In a footer line">
        <div className="flex w-full max-w-xl flex-wrap items-center justify-between gap-4 rounded-card bg-ink px-5 py-4 text-surface">
          <span className="text-xs opacity-60">© 2026 Ecto Containment Unit</span>
          <PoweredByKiln version="0.4.0" />
        </div>
      </Variant>
      <Variant label="On its own">
        <PoweredByKiln size="md" />
      </Variant>
    </Stage>
  );
}
