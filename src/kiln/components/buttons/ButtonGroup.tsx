import type { ReactNode } from "react";
import { cn } from "../../cn";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { CONTROL_FIT, useFeelProps, type FeelProps } from "../../feel";

/** Joins adjacent buttons into one strip. Children should be Buttons of the same size. */
export function ButtonGroup(kilnProps: {
  children: ReactNode; className?: string; label?: string;
  /** Accessibility features to add for this group (the strip itself has nothing to animate; the page CSS answers `largeTargets`, `strongFocus` and `highContrast` for the buttons inside). Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps) {
  const [{ children, className, label, accessibilityFeatures }, feel] = useFeelProps(kilnProps);
  const { rootProps } = useA11yProps(accessibilityFeatures, feel, CONTROL_FIT);
  return (
    <div
      {...rootProps}
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-stretch",
        "[&>*]:rounded-none [&>*:first-child]:rounded-l-control [&>*:last-child]:rounded-r-control",
        "[&>*+*]:border-l [&>*+*]:border-line-strong/60",
        className,
      )}
    >
      {children}
    </div>
  );
}
