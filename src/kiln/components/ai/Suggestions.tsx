import type { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "../../cn";
import { springSoft, staggerChild, staggerParent } from "../../motion";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { useFeelProps, type FeelProps } from "../../feel";

export type Suggestion = { label: string; prompt?: string; icon?: ReactNode };

/**
 * Prompt starters as chips. They wrap on wide screens and scroll sideways on
 * a phone; picking one hands its prompt back.
 */
export function Suggestions(kilnProps: {
  items: Suggestion[];
  /** Called with what was picked. */ onPick: (prompt: string) => void;
  /** Most starters to offer at once; the rest are left out. Fewer choices are picked faster. Default 5. */
  maxVisible?: number;
  className?: string; accessibilityFeatures?: AccessibilityFeaturesProp } & FeelProps) {
  const [{ items, onPick, maxVisible = 5, className, accessibilityFeatures }, feel] = useFeelProps(kilnProps);
  const { rootProps } = useA11yProps(accessibilityFeatures, feel);
  return (
    <motion.ul
      {...rootProps}
      variants={staggerParent}
      initial="hidden"
      animate="visible"
      className={cn("flex max-w-full gap-2 k-scroll overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible", className)}
    >
      {items.slice(0, maxVisible).map((s) => (
        <motion.li key={s.label} variants={staggerChild} className="max-w-full shrink-0">
          <motion.button
            type="button"
            onClick={() => onPick(s.prompt ?? s.label)}
            transition={springSoft}
            className="inline-flex h-9 max-w-full items-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface px-3.5 text-[0.84375rem] text-ink transition-colors hover:border-line-strong hover:bg-raised focus-visible:outline-2 focus-visible:outline-accent [&_svg]:size-4 [&_svg]:text-muted"
          >
            {s.icon}
            <span className="truncate">{s.label}</span>
          </motion.button>
        </motion.li>
      ))}
    </motion.ul>
  );
}
