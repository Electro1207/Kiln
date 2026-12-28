import { forwardRef, type ElementType, type HTMLAttributes } from "react";
import { cn } from "../../cn";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { useFeelProps, joinRefs, type FeelProps } from "../../feel";

export type VisuallyHiddenProps = HTMLAttributes<HTMLElement> & {
  /** The element to render. Default "span". */
  as?: ElementType;
  /** Show it while it or something inside it has focus (a skip link, a shortcut hint). */
  focusable?: boolean;
  /** Accessibility features to add for this element only (matters while `focusable` shows it). Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps;

/** Content that screen readers read and the screen does not show. */
export const VisuallyHidden = forwardRef<HTMLElement, VisuallyHiddenProps>(function VisuallyHidden(
  kilnProps,
  ref,
) {
  const [{ as: Tag = "span", focusable, className, accessibilityFeatures, style, ...rest }, feel] = useFeelProps(kilnProps);
  const { rootProps } = useA11yProps(accessibilityFeatures, feel);
  return <Tag {...rest} {...rootProps} ref={joinRefs(rootProps.ref, ref)} style={{ ...rootProps.style, ...style }}  className={cn("sr-only", focusable && "focus:not-sr-only focus-within:not-sr-only", className)} />;
});
