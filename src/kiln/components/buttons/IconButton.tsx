import { forwardRef, type ReactNode, type MouseEvent } from "react";
import { MotionConfig, motion, type HTMLMotionProps } from "motion/react";
import { cn } from "../../cn";
import { springSnappy } from "../../motion";
import { announce } from "../accessibility/announce";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { useAction, useFeelProps, joinRefs, type FeelProps } from "../../feel";

export type IconButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  /** Required: an icon-only button has no visible name. */
  "aria-label": string;
  icon: ReactNode;
  variant?: "solid" | "soft" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  /** Round, or square with rounded corners. */ shape?: "round" | "square";
  /** Said to screen readers when an `onClick` that returns a promise has worked. Default "Done". */
  doneLabel?: string;
  /** Accessibility features to add for this button only. `reduceMotion` removes the press scale; `largeTargets` and `strongFocus` are answered by the page CSS. Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps;

const variants = {
  solid: "bg-btn-primary text-btn-primary-ink hover:bg-btn-primary-hover",
  soft: "bg-btn-secondary text-btn-secondary-ink hover:bg-btn-secondary-hover",
  ghost: "text-muted hover:text-ink hover:bg-raised",
  outline: "border border-line-strong text-ink hover:bg-raised",
};
const FITS = { sm: { height: 32 }, md: { height: 40 }, lg: { height: 48 } };
const sizes = { sm: "size-8 [&_svg]:size-4", md: "size-10 [&_svg]:size-[18px]", lg: "size-12 [&_svg]:size-5" };

/** A square or round button with only an icon. Needs an `aria-label`. Sizes sm, md and lg are 32, 40 and 48px. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  kilnProps,
  ref,
) {
  const [{ icon, variant = "ghost", size = "md", shape = "round", className, disabled, doneLabel = "Done", accessibilityFeatures, ...rest }, feel] = useFeelProps(kilnProps);
  const { a11y, rootProps } = useA11yProps(accessibilityFeatures, feel, FITS[size]);
  // An onClick that returns a promise confirms on the button itself: the icon turns into a tick for a moment.
  const [status, act] = useAction(rest.onClick as ((e: MouseEvent<HTMLButtonElement>) => unknown) | undefined, () => announce(doneLabel));
  const el = (
    <motion.button
      type="button"
      transition={springSnappy}
      disabled={disabled}
      className={cn(
        "k-touch relative inline-grid shrink-0 place-items-center transition-[background-color,color] duration-200 ease-out-soft disabled:opacity-50",
        shape === "round" ? "rounded-full" : "rounded-control",
        variants[variant],
        sizes[size],
        className,
      )}
      {...rootProps} ref={joinRefs(rootProps.ref, ref)}
      {...rest}
      aria-busy={status === "pending" || undefined}
      onClick={act as typeof rest.onClick}
      style={{ ...rootProps.style, ...rest.style }}
    >
      <span className="grid place-items-center [&>*]:[grid-area:1/1]">
        <span className="k-swap grid place-items-center" data-on={status !== "success" || undefined}>{icon}</span>
        <svg viewBox="0 0 16 16" className="k-swap" data-on={status === "success" || undefined} aria-hidden>
          <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </motion.button>
  );
  return a11y.reduceMotion ? <MotionConfig reducedMotion="always">{el}</MotionConfig> : el;
});
