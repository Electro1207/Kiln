import { forwardRef, useCallback, useEffect, useMemo, useRef, type MouseEvent, type ReactElement, type ReactNode, type Ref, type RefAttributes } from "react";
import { AnimatePresence, MotionConfig, motion, type HTMLMotionProps } from "motion/react";
import { cn } from "../../cn";
import { spring, springSnappy, useMotionTier } from "../../motion";
import { announce } from "../accessibility/announce";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { joinRefs, pulseSuccess, useFeelProps, useAction, type FeelProps } from "../../feel";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "danger";
export type ButtonSize = "sm" | "md" | "lg";
/** Corner shape. `theme` follows `--k-radius-control`; the others override it for this button only. */
export type ButtonShape = "theme" | "pill" | "square";

/** Icons used by Button. Pass a partial via `icons` to replace any. */
export interface ButtonIcons {
  /** Shown while `loading`; it spins. */
  spinner: ReactNode;
  /** The tick shown once the action has worked. */
  done: ReactNode;
}
/** Every piece of text Button adds itself. Pass a partial via `labels` to translate. */
export interface ButtonLabels {
  /** Said to screen readers when the action has worked. */
  done: string;
}
export const buttonLabels: ButtonLabels = { done: "Done" };
export const buttonIcons: ButtonIcons = {
  spinner: (
    <svg viewBox="0 0 16 16">
      <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
      <path d="M14 8a6 6 0 0 0-6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  done: (
    <svg viewBox="0 0 16 16">
      <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

type ButtonOwnProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Corners: `theme` (default) uses `--k-radius-control`, `pill` is fully round, `square` has none. */
  shape?: ButtonShape;
  loading?: boolean;
  /** Shows the tick and pulses. Only needed when you drive the state yourself: an `onClick` that returns a promise does it all alone. */
  success?: boolean;
  /** Icon before the label. */
  leading?: ReactNode;
  /** Icon after the label. */
  trailing?: ReactNode;
  children?: ReactNode;
  /** Replace any built-in icon. Merged over `buttonIcons`. */
  icons?: Partial<ButtonIcons>;
  /** Override any UI text. Merged over `buttonLabels`. */
  labels?: Partial<ButtonLabels>;
  /** Accessibility features to add for this button only. `calm`, `reduceMotion` and `noFlashing` drop the blur while loading (the fade stays); `largeTargets` and `strongFocus` are answered by the page CSS. Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps;

export type ButtonProps = Omit<HTMLMotionProps<"button">, "children"> & ButtonOwnProps & { href?: undefined };

/** A Button that goes somewhere: pass `href` and it renders as an `<a>` with the same look, sizes and press feel. */
export type ButtonLinkProps = Omit<HTMLMotionProps<"a">, "children" | "href"> &
  ButtonOwnProps & {
    href: string;
    /** Opens in a new tab with `rel="noreferrer"`. Explicit `target` and `rel` still win. */
    external?: boolean;
  };

const variants: Record<ButtonVariant, string> = {
  primary: "bg-btn-primary text-btn-primary-ink hover:bg-btn-primary-hover",
  secondary: "bg-btn-secondary text-btn-secondary-ink hover:bg-btn-secondary-hover",
  ghost: "bg-transparent text-ink hover:bg-raised",
  outline: "bg-transparent text-ink border border-line-strong hover:bg-raised",
  danger: "bg-btn-danger text-btn-danger-ink hover:bg-btn-danger-hover",
};

const shapes: Record<ButtonShape, string> = { theme: "rounded-control", pill: "rounded-full", square: "rounded-none" };

const sizes: Record<ButtonSize, string> = {
  sm: "k-ctl-sm px-3 gap-1.5",
  md: "k-ctl-md px-4 gap-2",
  lg: "k-ctl-lg px-6 gap-2.5",
};

type ButtonComponent = {
  (props: ButtonProps & RefAttributes<HTMLButtonElement>): ReactElement | null;
  (props: ButtonLinkProps & RefAttributes<HTMLAnchorElement>): ReactElement | null;
};

/** The main action. Five variants, three sizes, optional icons, and loading and success states that keep its width: return a promise from `onClick` and both run by themselves. Extra props and `ref` go to the `<button>`; with `href` it is an `<a>` that looks the same. */
export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps | ButtonLinkProps>(function Button(
  kilnProps,
  ref,
) {
  const [{ variant = "primary", size = "md", shape = "theme", loading: loadingProp = false, success = false, leading, trailing, children, className, icons, labels, accessibilityFeatures, ...rest }, feel] = useFeelProps(kilnProps);
  const { a11y, rootProps } = useA11yProps(accessibilityFeatures, feel);
  const ic = useMemo(() => ({ ...buttonIcons, ...icons }), [icons]);
  const link = typeof rest.href === "string";
  const say = labels?.done ?? buttonLabels.done;
  // An onClick that returns a promise drives the spinner and the tick by itself.
  const [status, act] = useAction(rest.onClick as ((e: MouseEvent<HTMLElement>) => unknown) | undefined, () => announce(say));
  const loading = loadingProp || status === "pending";
  const done = !loading && (success || status === "success");
  const node = useRef<HTMLElement | null>(null);
  const self = useCallback((el: Element | null) => { node.current = el as HTMLElement | null; }, []);
  useEffect(() => {
    if (!success) return;
    pulseSuccess(node.current);
    announce(say);
  }, [success, say]);
  const { disabled, ...buttonRest } = rest as Omit<ButtonProps, keyof ButtonOwnProps>;
  const inert = (!link && Boolean(disabled)) || loadingProp;
  const classes = cn(
    "k-press k-touch relative inline-flex select-none items-center justify-center whitespace-nowrap font-medium",
    shapes[shape],
    "transition-[background-color,color,opacity,border-color] duration-200 ease-out-soft",
    !link && disabled && "opacity-50",
    loading && link && "pointer-events-none",
    variants[variant],
    sizes[size],
    className,
  );
  // Low-end devices keep the fade and scale but skip the blur, which repaints every frame.
  // Blur is allowed here (exception to the no-blur-in-motion rule): one small label at a time, only while loading flips.
  const lite = useMotionTier() === "lite" || a11y.calm || a11y.reduceMotion || a11y.noFlashing;
  const content = (
    <>
      <motion.span
        className={cn("inline-flex items-center", sizes[size].split(" ").find((c) => c.startsWith("gap-")))}
        animate={loading || done ? { opacity: 0, scale: 0.97, ...(lite ? {} : { filter: "blur(2px)" }) } : { opacity: 1, scale: 1, ...(lite ? {} : { filter: "blur(0px)" }) }}
        transition={spring}
      >
        {leading && <span className="inline-flex shrink-0 [&>svg]:size-4">{leading}</span>}
        {typeof children === "string" ? <span className="truncate">{children}</span> : children}
        {trailing && <span className="inline-flex shrink-0 [&>svg]:size-4">{trailing}</span>}
      </motion.span>
      <AnimatePresence>
        {loading && (
          <motion.span
            key="spin"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={springSnappy}
            className="absolute inset-0 grid place-items-center"
          >
            <span className="grid animate-spin [&>svg]:size-4" aria-hidden>{ic.spinner}</span>
          </motion.span>
        )}
      </AnimatePresence>
      <span className="k-swap absolute inset-0 grid place-items-center [&>svg]:size-4" data-on={done || undefined} aria-hidden>{ic.done}</span>
    </>
  );

  const wrap = (el: ReactElement) => (a11y.reduceMotion ? <MotionConfig reducedMotion="always">{el}</MotionConfig> : el);
  if (link) {
    const { external, ...anchor } = rest as Omit<ButtonLinkProps, keyof ButtonOwnProps>;
    return wrap(
      <motion.a
        transition={springSnappy}
        aria-busy={loading || undefined}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        className={classes}
        {...rootProps} ref={joinRefs(rootProps.ref, joinRefs(self, ref as Ref<HTMLAnchorElement>))}
        {...anchor}
        style={{ ...rootProps.style, ...anchor.style }}
      >
        {content}
      </motion.a>,
    );
  }
  return wrap(
    <motion.button
      transition={springSnappy}
      disabled={inert}
      aria-busy={loading || undefined}
      className={classes}
      {...rootProps} ref={joinRefs(rootProps.ref, joinRefs(self, ref as Ref<HTMLButtonElement>))}
      {...buttonRest}
      onClick={act as typeof buttonRest.onClick}
      style={{ ...rootProps.style, ...buttonRest.style }}
    >
      {content}
    </motion.button>,
  );
}) as ButtonComponent;
