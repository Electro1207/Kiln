import { useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PenLine, ThumbsUp } from "lucide-react";
import { cn } from "../../cn";
import { useControllable } from "../../controllable";
import { easeOut, fade, springFirm } from "../../motion";
import { Button } from "../buttons/Button";
import { SegmentedControl } from "../buttons/SegmentedControl";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { useFeelProps, type FeelProps } from "../../feel";

export type Review = {
  id: string;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** ISO date. */
  date: string;
  title: string;
  body: string;
  helpful: number;
  verified?: boolean;
};

const STAR = "M12 2.8l2.75 5.6 6.15.9-4.45 4.33 1.05 6.12L12 16.86l-5.5 2.9 1.05-6.13L3.1 9.3l6.15-.9z";

/** Text used by Stars. Pass a partial via `labels` to translate or reword. */
export interface StarsLabels {
  /** aria-label of the star image, given the value formatted to one decimal. */
  rating: (value: string) => string;
}
export const starsLabels: StarsLabels = { rating: (v) => `${v} out of 5 stars` };

export interface StarsIcons {
  /** One star. Drawn twice: dimmed, then in the accent colour clipped to the value. Should fill with currentColor. */
  star: ReactNode;
}
export const starsIcons: StarsIcons = { star: <svg viewBox="0 0 24 24"><path d={STAR} /></svg> };

/** Read-only stars that can show a fraction (4.3 fills 4 and a third). */
export function Stars(kilnProps: { value: number; size?: number; label?: string; labels?: Partial<StarsLabels>; /** Replace any built-in icon. Merged over `starsIcons`. */ icons?: Partial<StarsIcons>; /** Accessibility features to add for these stars only. High contrast draws the empty stars darker. Adds to the person's own settings, never removes them. */ accessibilityFeatures?: AccessibilityFeaturesProp } & FeelProps) {
  const [{ value, size = 16, label, labels, icons, accessibilityFeatures }, feel] = useFeelProps(kilnProps);
  const { a11y, rootProps } = useA11yProps(accessibilityFeatures, feel);
  const l = { ...starsLabels, ...labels };
  const ic = { ...starsIcons, ...icons };
  return (
    <span {...rootProps} className="inline-flex" role="img" aria-label={label ?? l.rating(value.toFixed(1))}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, value - i));
        return (
          <span key={i} className="relative inline-block" style={{ width: size, height: size }} aria-hidden>
            <span className={cn("absolute inset-0 [&>svg]:size-full [&>svg]:fill-current", a11y.highContrast ? "text-line-strong" : "text-active")}>{ic.star}</span>
            <span className="absolute inset-y-0 left-0 overflow-hidden text-warning" style={{ width: `${fill * 100}%` }}>
              <span className="block [&>svg]:size-full [&>svg]:fill-current" style={{ width: size, height: size }}>{ic.star}</span>
            </span>
          </span>
        );
      })}
    </span>
  );
}

/** Text used by ReviewsSummary. Pass a partial via `labels` to translate or reword. */
export interface ReviewsSummaryLabels {
  /** Suffix after the average, e.g. "out of 5". */
  outOf: string;
  /** Review count text, given the formatted count. */
  reviews: (count: string) => string;
  /** aria-label of the distribution list. */
  ratingsByStars: string;
  /** Row label in the distribution, e.g. "5 star". */
  star: (n: number) => string;
  /** aria-label of a distribution count. */
  starCount: (count: number) => string;
  /** Write-a-review button. */
  write: string;
  /** Heading above the reviews. */
  heading: string;
  /** aria-label of the sort control. */
  sort: string;
  sortHelpful: string;
  sortNewest: string;
  /** Badge after the author of a verified review (keep the leading " · "). */
  verified: string;
  /** Helpful vote button text. */
  helpful: string;
  /** aria-label of the helpful count. */
  helpfulCount: (count: number) => string;
}
export const reviewsSummaryLabels: ReviewsSummaryLabels = {
  outOf: "out of 5",
  reviews: (count) => `${count} reviews`,
  ratingsByStars: "Ratings by stars",
  star: (n) => `${n} star`,
  starCount: (count) => `${count} reviews`,
  write: "Write a review",
  heading: "What people say",
  sort: "Sort reviews",
  sortHelpful: "Most helpful",
  sortNewest: "Newest",
  verified: " · Verified buyer",
  helpful: "Helpful",
  helpfulCount: (count) => `${count} people found this helpful`,
};

/**
 * Average, distribution and the reviews themselves. The bars grow in once when
 * scrolled into view; "Helpful" votes count up in place.
 */
export interface ReviewsSummaryIcons {
  /** Write-a-review button. */
  write: ReactNode;
  /** Helpful button. */
  helpful: ReactNode;
  /** The star in the rating rows; see `StarsIcons`. */
  star: ReactNode;
}
export const reviewsSummaryIcons: ReviewsSummaryIcons = { write: <PenLine />, helpful: <ThumbsUp />, star: starsIcons.star };

export function ReviewsSummary(kilnProps: {
  /** The reviews; the average and the bars are worked out from them. */ reviews: Review[];
  /** Controlled order. Leave out to let the list keep its own. */
  sort?: "helpful" | "newest";
  /** Where the uncontrolled order starts. Default `"helpful"`. */
  defaultSort?: "helpful" | "newest";
  /** Called with the new order, controlled or not. */
  onSortChange?: (sort: "helpful" | "newest") => void;
  /** Called when someone wants to write a review. Leave out to hide the button. */ onWrite: () => void;
  className?: string;
  /** BCP 47 locale for dates and numbers. Defaults to "en-US". */
  locale?: string;
  /** Override any UI text. Merged over `reviewsSummaryLabels`. */
  labels?: Partial<ReviewsSummaryLabels>;
  /** Replace any built-in icon. Merged over `reviewsSummaryIcons`. */
  icons?: Partial<ReviewsSummaryIcons>;
  /** Accessibility features to add for this summary only. Calm and reduced motion show the rating bars full-grown at once. Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps) {
  const [{ reviews, sort: sortProp, defaultSort = "helpful", onSortChange, onWrite, className, locale, labels, icons, accessibilityFeatures }, feel] = useFeelProps(kilnProps);
  const { a11y, rootProps } = useA11yProps(accessibilityFeatures, feel);
  const still = a11y.reduceMotion || a11y.calm;
  const l = { ...reviewsSummaryLabels, ...labels };
  const ic = useMemo(() => ({ ...reviewsSummaryIcons, ...icons }), [icons]);
  const [sort, setSort] = useControllable<"helpful" | "newest">(sortProp, defaultSort, onSortChange);
  const [voted, setVoted] = useState<Record<string, boolean>>({});
  const total = reviews.length;
  const average = total ? reviews.reduce((s, r) => s + r.rating, 0) / total : 0;
  const counts = [5, 4, 3, 2, 1].map((n) => reviews.filter((r) => r.rating === n).length);
  const sorted = useMemo(() => [...reviews].sort((a, b) =>
    sort === "helpful" ? b.helpful - a.helpful : b.date.localeCompare(a.date)), [reviews, sort]);
  const fmt = (d: string) => new Date(d + "T12:00:00").toLocaleDateString(locale ?? "en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <div {...rootProps} className={cn("@container w-full", className)}>
      <div className="grid grid-cols-1 gap-8 @4xl:grid-cols-[300px_minmax(0,1fr)] @4xl:gap-12">
      <div className="flex flex-col gap-5">
        <div>
          <p className="flex items-baseline gap-2">
            <span className="text-[2.5rem] font-semibold leading-none tracking-[-0.02em] text-ink tabular">{average.toFixed(1)}</span>
            <span className="text-sm text-muted">{l.outOf}</span>
          </p>
          <div className="mt-2 flex items-center gap-2">
            <Stars value={average} size={18} icons={ic} accessibilityFeatures={accessibilityFeatures} />
            <span className="text-[0.8125rem] text-muted">{l.reviews(total.toLocaleString())}</span>
          </div>
        </div>
        <motion.ul className="flex flex-col gap-2" initial={still ? "shown" : "hidden"} whileInView="shown" viewport={{ once: true, amount: 0.6 }} aria-label={l.ratingsByStars}>
          {[5, 4, 3, 2, 1].map((n, i) => {
            const share = total ? counts[i] / total : 0;
            return (
              <li key={n} className="grid grid-cols-[44px_minmax(0,1fr)_36px] items-center gap-3 text-[0.8125rem]">
                <span className="text-muted tabular">{l.star(n)}</span>
                <span className="h-2 overflow-hidden rounded-full bg-active" aria-hidden>
                  <motion.span
                    className="block h-full origin-left rounded-full bg-warning"
                    variants={{ hidden: { scaleX: 0 }, shown: { scaleX: share, transition: { ...springFirm, delay: 0.05 + i * 0.06 } } }}
                  />
                </span>
                <span className="text-right text-muted tabular" aria-label={l.starCount(counts[i])}>{counts[i].toLocaleString()}</span>
              </li>
            );
          })}
        </motion.ul>
        <Button variant="outline" leading={ic.write} onClick={onWrite} className="self-start">{l.write}</Button>
      </div>

      <div className="flex min-w-0 flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-semibold text-ink">{l.heading}</h3>
          <SegmentedControl size="sm" label={l.sort} value={sort} onChange={setSort} options={[{ value: "helpful", label: l.sortHelpful }, { value: "newest", label: l.sortNewest }]} />
        </div>
        {/* Re-sorting fades the list out and back in; cards never fly across each other. */}
        <AnimatePresence initial={false} mode="wait">
        <motion.ul key={sort} className="flex flex-col gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.2, ease: easeOut } }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
          {sorted.map((r) => {
            const on = !!voted[r.id];
            const count = r.helpful + (on ? 1 : 0);
            return (
              <li key={r.id} className="rounded-card bg-surface p-4 @xl:p-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <Stars value={r.rating} size={14} icons={ic} accessibilityFeatures={accessibilityFeatures} />
                  <span className="text-sm font-medium text-ink">{r.title}</span>
                </div>
                <p className="mt-2 text-sm text-ink">{r.body}</p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[0.8125rem] text-muted">
                  <span>{r.author}{r.verified && <span className="text-positive">{l.verified}</span>} · {fmt(r.date)}</span>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setVoted((v) => ({ ...v, [r.id]: !v[r.id] }))}
                    className={cn("inline-flex h-8 items-center gap-1.5 rounded-control px-2.5 transition-colors duration-200", on ? "bg-btn-secondary text-btn-secondary-ink" : "hover:bg-raised hover:text-ink")}
                  >
                    <span className="inline-flex [&>svg]:size-3.5" aria-hidden>{ic.helpful}</span>
                    {l.helpful}
                    <span className="grid min-w-[2ch] text-left tabular [&>*]:[grid-area:1/1]" aria-label={l.helpfulCount(count)}>
                      <motion.span initial={false} animate={{ opacity: on ? 0 : 1 }} transition={on ? { duration: 0.09, ease: easeOut } : { ...fade, delay: 0.08 }} aria-hidden>{r.helpful}</motion.span>
                      <motion.span initial={false} animate={{ opacity: on ? 1 : 0 }} transition={on ? { ...fade, delay: 0.08 } : { duration: 0.09, ease: easeOut }} aria-hidden>{r.helpful + 1}</motion.span>
                    </span>
                  </button>
                </div>
              </li>
            );
          })}
        </motion.ul>
        </AnimatePresence>
      </div>
      </div>
    </div>
  );
}
