import { type ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";
import { cn } from "../../cn";
import { easeOut, springSnappy } from "../../motion";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { useControllable, type Size } from "../../controllable";
import { useFeelProps, type FeelProps } from "../../feel";

/** A button that stays pressed: bold, mute, favourite, follow. */
/** Text swaps hand over rather than overlap: the old words leave quickly, then the new ones arrive. */
const textSwap = (show: boolean) => (show ? { duration: 0.18, delay: 0.08, ease: easeOut } : { duration: 0.09, ease: easeOut });

const FITS = { sm: { height: 32 }, md: { height: 40 }, lg: { height: 48 } };

export function ToggleButton(kilnProps: {
  /** Controlled state. Leave out and use `defaultPressed` to let the button keep its own. */
  pressed?: boolean;
  /** Whether it starts pressed. */ defaultPressed?: boolean;
  /** Called when it is pressed or released. */ onPressedChange?: (v: boolean) => void;
  disabled?: boolean;
  children?: ReactNode;
  /** Label shown while pressed ("Saved"). Shares a cell with `children`, so the width never jumps. */
  pressedChildren?: ReactNode;
  icon?: ReactNode;
  /** Shown instead of `icon` while pressed. */
  pressedIcon?: ReactNode;
  className?: string;
  size?: Size;
  "aria-label"?: string;
  /** Accessibility features to add for this button only. `reduceMotion` removes the press scale and icon swap movement; the pressed state is always `aria-pressed` and a fill, never colour alone. Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps) {
  const [{
  pressed: pressedProp, defaultPressed = false, onPressedChange, children, pressedChildren, icon, pressedIcon, className, size = "md", disabled, "aria-label": ariaLabel, accessibilityFeatures,
}, feel] = useFeelProps(kilnProps);
  const { a11y, rootProps } = useA11yProps(accessibilityFeatures, feel, FITS[size]);
  const [pressed, setPressed] = useControllable(pressedProp, defaultPressed, onPressedChange);
  const swapIcon = !!pressedIcon;
  const swapLabel = pressedChildren != null;
  const el = (
    <motion.button
      type="button"
      {...rootProps}
      aria-pressed={pressed}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => setPressed(!pressed)}
      transition={springSnappy}
      className={cn(
        "k-touch inline-flex items-center justify-center gap-2 rounded-control font-medium transition-[background-color,color] duration-200 ease-out-soft disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4",
        size === "sm" ? "h-8 min-w-8 px-2.5 text-[0.8125rem]" : size === "lg" ? "h-12 min-w-12 px-4 text-[0.9375rem]" : "h-10 min-w-10 px-3.5 text-sm",
        pressed ? "bg-btn-secondary text-btn-secondary-ink" : "bg-transparent text-muted hover:bg-raised hover:text-ink",
        className,
      )}
    >
      {icon && (
        <span className="grid size-4 shrink-0 [&>*]:[grid-area:1/1]" aria-hidden>
          <span className="k-swap grid place-items-center" data-on={!(pressed && swapIcon) || undefined}>
            {icon}
          </span>
          {swapIcon && (
            <span className={cn("k-swap", "grid place-items-center", pressed && "text-accent")} data-on={pressed || undefined}>
              {pressedIcon}
            </span>
          )}
        </span>
      )}
      {children != null && (
        swapLabel ? (
          <span className="grid justify-items-center [&>*]:[grid-area:1/1]">
            <motion.span initial={false} animate={{ opacity: pressed ? 0 : 1 }} transition={textSwap(!pressed)} aria-hidden={pressed}>{children}</motion.span>
            <motion.span initial={false} animate={{ opacity: pressed ? 1 : 0 }} transition={textSwap(pressed)} aria-hidden={!pressed}>{pressedChildren}</motion.span>
          </span>
        ) : <span>{children}</span>
      )}
    </motion.button>
  );
  return a11y.reduceMotion ? <MotionConfig reducedMotion="always">{el}</MotionConfig> : el;
}
