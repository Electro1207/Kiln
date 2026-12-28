import { motion } from "motion/react";
import { cn } from "../../cn";
import { spring } from "../../motion";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { useFeelProps, type FeelProps } from "../../feel";

export type MasonryItem = { id: string; src: string; alt: string; width: number; height: number; caption?: string };

/* One arrangement per width, switched by media queries: 2 columns, then the most `columns` allows. The
   pictures are dealt into columns by their own proportions, each into the shortest column so far, so the
   columns end level in every browser (CSS columns balance differently in Safari and leave one short). */
const LAYOUTS = {
  2: [{ n: 2, className: "flex" }],
  3: [
    { n: 2, className: "flex @4xl:hidden" },
    { n: 3, className: "hidden @4xl:flex" },
  ],
  4: [
    { n: 2, className: "flex @xl:hidden" },
    { n: 3, className: "hidden @xl:flex @4xl:hidden" },
    { n: 4, className: "hidden @4xl:flex" },
  ],
} as const;

/** Tallest pictures first, each into the shortest column, so one tall picture late in the list can't
    overhang; then each column goes back into the original order, so it still reads top to bottom. */
function deal(items: MasonryItem[], n: number) {
  const cols = Array.from({ length: n }, () => ({ h: 0, items: [] as { it: MasonryItem; i: number }[] }));
  const byHeight = items.map((it, i) => ({ it, i })).sort((a, b) => b.it.height / b.it.width - a.it.height / a.it.width);
  for (const e of byHeight) {
    const c = cols.reduce((a, b) => (b.h < a.h ? b : a));
    c.items.push(e);
    c.h += e.it.height / e.it.width;
  }
  return cols.map((c) => c.items.sort((a, b) => a.i - b.i).map((e) => e.it));
}

/** Pictures of mixed heights in columns. Each rises in as it enters the view; `calm`, `reduceMotion` and `noFlashing` show them at once and stop the hover zoom. */
export function Masonry(kilnProps: { items: MasonryItem[]; /** How many columns there are when there is room. */ columns?: 2 | 3 | 4; className?: string; /** Accessibility features to add for this grid only (`calm`, `reduceMotion` and `noFlashing` skip the rise and the zoom). Adds to the person's own settings, never removes them. */ accessibilityFeatures?: AccessibilityFeaturesProp } & FeelProps) {
  const [{ items, columns = 3, className, accessibilityFeatures }, feel] = useFeelProps(kilnProps);
  const { a11y, rootProps } = useA11yProps(accessibilityFeatures, feel);
  const still = a11y.calm || a11y.reduceMotion || a11y.noFlashing;
  return (
    <div {...rootProps} className={cn("@container w-full", className)}>
      {LAYOUTS[columns].map(({ n, className: shown }) => (
        <div key={n} className={cn("items-start gap-3 @xl:gap-4", shown)}>
          {deal(items, n).map((col, c) => (
            <ul key={c} className="flex min-w-0 flex-1 flex-col gap-3 @xl:gap-4">
              {col.map((it) => (
                <motion.li
                  key={it.id}
                  initial={still ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                  transition={{ ...spring, delay: c * 0.07 }}
                >
                  <figure className="group overflow-hidden rounded-card bg-raised">
                    <img decoding="async"
                      src={it.src}
                      alt={it.alt}
                      width={it.width}
                      height={it.height}
                      loading="lazy"
                      className={cn("block h-auto w-full", !still && "transition-transform duration-[1200ms] ease-out-soft group-hover:scale-[1.04]")}
                    />
                    {it.caption && <figcaption className="px-3 py-2 text-xs text-muted">{it.caption}</figcaption>}
                  </figure>
                </motion.li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </div>
  );
}
