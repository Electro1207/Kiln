import { useLayoutEffect, useRef, type ElementType, type ReactNode } from "react";
import { useInView } from "motion/react";
import { cn } from "../../cn";
import { easeOut } from "../../motion";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { useFeelProps, joinRefs, type FeelProps } from "../../feel";

export type RevealProps = {
  children: ReactNode;
  /** Element to render. Default `div`. */
  as?: ElementType;
  /** Where it comes from: it rises from below by default. */
  from?: "bottom" | "top" | "left" | "right";
  /** How far it travels, in px. */
  distance?: number;
  /** Seconds before it starts. Give siblings 0.06 to 0.09 more each to stagger them. */
  delay?: number;
  /** Play again every time it re-enters the screen. */
  repeat?: boolean;
  className?: string;
  /**
   * Accessibility features this component supports on its own, on top of the person's settings and any
   * AccessibilityScope: "all", "none", a profile name, a list of profiles, or single features. Reduced motion shows the content in place, with no rise or fade.
   */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps;

const DURATION = 720;

/**
 * Wraps anything and lets it rise into place, with a fade, the first time it
 * scrolls into view. It runs as one Web Animation of transform and opacity, so
 * it stays on the compositor however many are on the page. With reduced
 * motion the content is simply there.
 */
export function Reveal(kilnProps: RevealProps) {
  const [{ children, as: Tag = "div", from = "bottom", distance = 24, delay = 0, repeat, className, accessibilityFeatures }, feel] = useFeelProps(kilnProps);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: !repeat, amount: 0.2, margin: "0px 0px -8% 0px" });
  const { a11y, rootProps } = useA11yProps(accessibilityFeatures, feel);
  const reduce = a11y.reduceMotion;
  const dx = from === "left" ? -distance : from === "right" ? distance : 0;
  const dy = from === "bottom" ? distance : from === "top" ? -distance : 0;
  const hidden = `translate3d(${dx}px, ${dy}px, 0)`;

  // A layout effect, so the hidden pose is set before the first paint and nothing flashes.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      el.style.opacity = el.style.transform = "";
      return;
    }
    if (!inView) {
      el.style.opacity = "0";
      el.style.transform = hidden;
      return;
    }
    const anim = el.animate(
      [{ opacity: 0, transform: hidden }, { opacity: 1, transform: "translate3d(0, 0, 0)" }],
      { duration: DURATION, delay: delay * 1000, easing: `cubic-bezier(${easeOut.join(",")})`, fill: "backwards" },
    );
    el.style.opacity = el.style.transform = "";
    return () => anim.cancel();
  }, [inView, reduce, hidden, delay]);

  return (
    <Tag className={cn(className)} {...rootProps} ref={joinRefs(rootProps.ref, ref)}>
      {children}
    </Tag>
  );
}
