import { useRef, type CSSProperties, type ReactNode, type RefObject } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "../../cn";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { useFeelProps, joinRefs, type FeelProps } from "../../feel";

export type ParallaxSectionProps = {
  children: ReactNode;
  /** Element to render. Default `section`. */
  as?: "section" | "header" | "footer" | "div" | "article";
  /**
   * How much it hangs back as it leaves, as a share of its own height: 0 scrolls
   * normally, 0.5 moves at half speed. Default 0.35.
   */
  lag?: number;
  /** The scale it shrinks to by the time it has left. Default 0.94. */
  scale?: number;
  /** How far it fades into what lies behind it by the time it has left, 0 to 1. Default 0.6. */
  dim?: number;
  /** The scrolling element, when it isn't the page. */
  container?: RefObject<HTMLElement | null>;
  id?: string;
  className?: string;
  style?: CSSProperties;
  /** Id of the heading that names this part of the page. */ "aria-labelledby"?: string;
  "aria-label"?: string;
  /**
   * Accessibility features this component supports on its own, on top of the person's settings and any
   * AccessibilityScope: "all", "none", a profile name, a list of profiles, or single features. Reduced motion keeps the section still, at full size and opacity.
   */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps;

/**
 * A section that hangs back as you scroll past it, so the next one slides over
 * it like a sheet over a stage: once its bottom edge reaches the bottom of the
 * screen it moves slower than the page, eases back and fades. It works at
 * any height, because nothing happens until the section is leaving. Give each
 * section an opaque background and stack them in order; later sections paint
 * over earlier ones. Transform and opacity only, tied to scroll; still under
 * reduced motion. Nothing is laid over the content, so at rest it is the
 * section and nothing else.
 */
export function ParallaxSection(kilnProps: ParallaxSectionProps) {
  const [{ children, as = "section", lag = 0.35, scale = 0.94, dim = 0.6, container, id, className, style, accessibilityFeatures, ...aria }, feel] = useFeelProps(kilnProps);
  const ref = useRef<HTMLElement>(null);
  const { a11y, rootProps } = useA11yProps(accessibilityFeatures, feel);
  const reduce = a11y.reduceMotion;
  const { scrollYProgress } = useScroll({ target: ref, container, offset: ["end end", "end start"] });
  const y = useTransform(scrollYProgress, (p) => (reduce ? "0%" : `${p * lag * 100}%`));
  const s = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, scale]);
  const opacity = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 1 - dim]);
  const Tag = motion[as];
  return (
    <Tag id={id} {...aria} {...rootProps} ref={joinRefs(rootProps.ref, ref as never)} style={{ ...rootProps.style, ...style }} className={cn("relative", className)}>
      <motion.div style={{ y, scale: s, opacity, transformOrigin: "50% 100%" }} className="relative will-change-transform">
        {children}
      </motion.div>
    </Tag>
  );
}
