import type { ReactNode } from "react";
import { cn } from "../../cn";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { CopyButton } from "../buttons/CopyButton";
import { useFeelProps, type FeelProps } from "../../feel";

export type DescriptionItem = {
  term: string;
  value: ReactNode;
  /** Plain text to copy. Shows a copy button when set. */
  copy?: string;
  /** Set mono for IDs, keys and codes. */
  mono?: boolean;
};

/** Text used by DescriptionList. Pass a partial via `labels` to translate or reword. */
export interface DescriptionListLabels {
  /** Label of a row copy button, given the term. */
  copy: (term: string) => string;
}
export const descriptionListLabels: DescriptionListLabels = { copy: (term) => `Copy ${term.toLowerCase()}` };

/**
 * Key and value pairs for the detail of one thing. Two columns from 640px,
 * stacked on phones. Values that people paste elsewhere carry a copy button
 * that keeps its place, so rows never shift.
 */
export function DescriptionList(kilnProps: { items: DescriptionItem[]; className?: string; title?: string; /** Override any UI text. Merged over `descriptionListLabels`. */ labels?: Partial<DescriptionListLabels>; /** Accessibility features to add for this list only (`highContrast` makes the term text and row lines stronger via the page rules). Adds to the person's own settings, never removes them. */ accessibilityFeatures?: AccessibilityFeaturesProp } & FeelProps) {
  const [{ items, className, title, labels, accessibilityFeatures }, feel] = useFeelProps(kilnProps);
  const l = { ...descriptionListLabels, ...labels };
  const { rootProps } = useA11yProps(accessibilityFeatures, feel);
  return (
    <dl {...rootProps} aria-label={title} className={cn("@container w-full overflow-hidden rounded-card border border-line bg-surface", className)}>
      {items.map((it) => (
        <div
          key={it.term}
          className="grid min-h-12 grid-cols-1 gap-x-6 gap-y-0.5 border-b border-line px-4 py-3 last:border-b-0 @xl:grid-cols-[minmax(0,200px)_1fr] @xl:items-center @xl:py-0"
        >
          <dt className="text-[0.8125rem] text-muted @xl:py-3">{it.term}</dt>
          <dd className="flex min-w-0 items-center justify-between gap-2 text-sm text-ink">
            <span className={cn("min-w-0 break-words", it.mono && "font-mono text-[0.8125rem]")}>{it.value}</span>
            {it.copy != null && <CopyButton value={it.copy} label={l.copy(it.term)} className="-my-1 -mr-2 shrink-0" />}
          </dd>
        </div>
      ))}
    </dl>
  );
}
