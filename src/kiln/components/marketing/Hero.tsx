import type { ReactNode } from "react";
import { motion, type Variants } from "motion/react";
import { cn } from "../../cn";
import { spring } from "../../motion";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { useFeelProps, type FeelProps } from "../../feel";

export type HeroProps = {
  title: ReactNode;
  /** The sentence under the title. */ lead: ReactNode;
  actions?: ReactNode;
  image: { src: string; alt: string; width: number; height: number };
  /** A short fact set under the actions: opening hours, a price, a date. */
  aside?: ReactNode;
  /** Use 2 when the hero is not the page's first screen. */
  headingLevel?: 1 | 2;
  className?: string;
  /** Accessibility features to add for this hero only. Reduced motion and calm show it at rest, with no entrance. Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps;

const parent: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } };
const child: Variants = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: spring } };

/** A first screen: title, one sentence, the action, and a large picture. */
export function Hero(kilnProps: HeroProps) {
  const [{ title, lead, actions, image, aside, headingLevel = 1, className, accessibilityFeatures }, feel] = useFeelProps(kilnProps);
  const { a11y, rootProps } = useA11yProps(accessibilityFeatures, feel);
  const still = a11y.reduceMotion || a11y.calm;
  const Heading = headingLevel === 2 ? motion.h2 : motion.h1;
  return (
    <motion.section
      {...rootProps}
      className={cn("@container w-full", className)}
      variants={parent}
      initial={still ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true }}
    >
      <div className="grid grid-cols-1 items-center gap-8 @2xl:grid-cols-[1.05fr_1fr] @2xl:gap-12">
      <div className="flex min-w-0 flex-col">
        <Heading variants={child} className="text-[clamp(2.25rem,7.5cqi,4.25rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink">
          {title}
        </Heading>
        <motion.p variants={child} className="mt-6 max-w-[34ch] text-[1.0625rem] leading-relaxed text-ink">
          {lead}
        </motion.p>
        {actions && (
          <motion.div variants={child} className="mt-8 flex flex-wrap gap-3">
            {actions}
          </motion.div>
        )}
        {aside && (
          <motion.div variants={child} className="mt-6 text-sm text-muted">
            {aside}
          </motion.div>
        )}
      </div>
      <motion.div variants={child} className="relative aspect-[4/5] overflow-hidden rounded-sheet bg-raised @2xl:aspect-[4/5]">
        <motion.img decoding="async"
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="size-full object-cover"
          initial={still ? false : { scale: 1.12 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>
      </div>
    </motion.section>
  );
}
