import { useMemo, type CSSProperties, type ReactNode } from "react";
import { cn } from "../../cn";
import { useTheme } from "../../theme";
import { colorwayColors, colorwayTokens, radiusTokens, type ColorwayTheme, type ColorwayColors } from "../../colorway";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { useFeelProps, type FeelProps } from "../../feel";

export type ColorwayProps = {
  children?: ReactNode;
  /** The colours, for whichever mode is showing. Pass `colorway` instead to give light and dark their own. */
  colors?: ColorwayColors;
  /** A whole colorway, with light and dark colours (and a radius). Wins over `colors`. */
  colorway?: ColorwayTheme;
  /** Force a mode for this part of the page. Default: the page's mode. */
  mode?: "light" | "dark";
  /** Element to render. Default `div`. */
  as?: "div" | "section" | "article" | "aside" | "header" | "footer";
  className?: string;
  style?: CSSProperties;
  id?: string;
  "aria-label"?: string;
  /** Id of the heading that names this part of the page. */ "aria-labelledby"?: string;
  /** Accessibility features to add for everything inside this part of the page. Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps;

/**
 * Colorways one part of a page in its own colours: pass a ground, an ink and an accent (or a whole
 * colorway), and every Kiln component inside takes them, buttons and focus rings included, worked out
 * so text stays readable. The box itself takes the ground and the ink. Nothing outside changes.
 */
export function Colorway(kilnProps: ColorwayProps) {
  const [{ children, colors, colorway, mode, as: Tag = "div", className, style, accessibilityFeatures, ...rest }, feel] = useFeelProps(kilnProps);
  const { rootProps } = useA11yProps(accessibilityFeatures, feel);
  const { resolved } = useTheme();
  const m = mode ?? resolved;
  const vars = useMemo(() => {
    const c = colorway ? colorwayColors(colorway, m) : colors;
    if (!c) return {};
    return { ...colorwayTokens(c, m), ...(colorway?.radius != null ? radiusTokens(colorway.radius) : {}) };
  }, [colors, colorway, m]);
  return (
    <Tag {...rest} {...rootProps} className={cn("bg-ground text-ink", m === "dark" && "dark", className)} style={{ ...vars, colorScheme: m, ...rootProps.style, ...style } as CSSProperties}>
      {children}
    </Tag>
  );
}
