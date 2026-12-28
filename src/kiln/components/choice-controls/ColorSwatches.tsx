import { createContext, useContext, useId, useMemo, useRef, type KeyboardEvent, type ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";
import { cn } from "../../cn";
import { useControllable } from "../../controllable";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { spring, springSnappy, fade } from "../../motion";
import { CONTROL_FIT, useFeelProps, type FeelProps } from "../../feel";

export type Swatch = { value: string; name: string; /** Set for pale colours so the tick is drawn dark. */ light?: boolean };

const SwatchOn = createContext(false);

/** The default tick: it draws itself in and out as the swatch is chosen. */
function DrawnTick() {
  const on = useContext(SwatchOn);
  return (
    <svg viewBox="0 0 16 16">
      <motion.path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
        initial={false} animate={{ pathLength: on ? 1 : 0 }} transition={on ? { ...springSnappy, delay: 0.08 } : { duration: 0.1 }} />
    </svg>
  );
}

/** Icons used by ColorSwatches. Pass a partial via `icons` to replace any. */
export interface ColorSwatchesIcons {
  /** On the chosen swatch. It takes dark or light ink to suit the colour. */
  check: ReactNode;
}
export const colorSwatchesIcons: ColorSwatchesIcons = { check: <DrawnTick /> };

/** Pick one colour. The ring slides to the choice; the tick pops in. */
export function ColorSwatches(kilnProps: {
  label?: string; /** Ready-made colours to pick from. */ swatches: Swatch[];
  /** Controlled value. Leave out and use `defaultValue` (or nothing: the first swatch) to let it keep its own. */
  value?: string; defaultValue?: string; onChange?: (v: string) => void; className?: string;
  /** Replace any built-in icon. Merged over `colorSwatchesIcons`. */
  icons?: Partial<ColorSwatchesIcons>;
  /** Accessibility features to add for this picker only. `reduceMotion` removes the hover and press scale. The chosen swatch is always marked by a ring and a tick, and each swatch is named, so colour is never the only cue (`colourSafe` needs nothing more). Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps) {
  const [{ label = "Colour", swatches, value: valueProp, defaultValue, onChange: onChangeProp, className, icons, accessibilityFeatures }, feel] = useFeelProps(kilnProps);
  const { a11y, rootProps } = useA11yProps(accessibilityFeatures, feel, CONTROL_FIT);
  const ic = useMemo(() => ({ ...colorSwatchesIcons, ...icons }), [icons]);
  const [value, onChange] = useControllable(valueProp, defaultValue ?? swatches[0]?.value ?? "", onChangeProp);
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = swatches.find((s) => s.value === value);
  const onKey = (e: KeyboardEvent, i: number) => {
    const d = ["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : ["ArrowLeft", "ArrowUp"].includes(e.key) ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + swatches.length) % swatches.length;
    onChange(swatches[n].value);
    refs.current[n]?.focus();
  };
  const el = (
    <div {...rootProps} className={cn("flex flex-col gap-3", className)}>
      <div className="flex items-baseline gap-2">
        <span id={`${id}-l`} className="text-sm font-medium text-ink">{label}</span>
        <span className="text-sm text-muted">{current?.name}</span>
      </div>
      <div role="radiogroup" aria-labelledby={`${id}-l`} className="flex flex-wrap gap-2.5">
        {swatches.map((s, i) => {
          const on = s.value === value;
          return (
            <button
              key={s.value}
              ref={(el) => { refs.current[i] = el; }}
              type="button"
              role="radio"
              aria-checked={on}
              aria-label={s.name}
              tabIndex={on ? 0 : -1}
              onClick={() => onChange(s.value)}
              onKeyDown={(e) => onKey(e, i)}
              className="relative grid size-9 place-items-center rounded-full outline-offset-4"
            >
              <motion.span aria-hidden initial={false} animate={{ opacity: on ? 1 : 0 }} transition={fade} className="pointer-events-none absolute inset-0 z-10 border-2 border-ink" style={{ borderRadius: 18 }} />
              <motion.span
                className="grid size-7 place-items-center rounded-full"
                style={{ background: s.value }} /* the swatch colour is the data: an allowed exception to tokens-only colour */
                whileHover={{ scale: 1.08 }}
                transition={spring}
              >
                <motion.span
                  aria-hidden
                  className={cn("grid [&>svg]:size-3.5", s.light ? "text-black/80" : "text-white" /* tick ink must contrast the arbitrary swatch, so it cannot be a theme token */)}
                  initial={false}
                  animate={{ opacity: on ? 1 : 0 }}
                  transition={on ? { ...springSnappy, delay: 0.08 } : { duration: 0.1 }}
                >
                  <SwatchOn.Provider value={on}>{ic.check}</SwatchOn.Provider>
                </motion.span>
              </motion.span>
            </button>
          );
        })}
      </div>
    </div>
  );
  return a11y.reduceMotion ? <MotionConfig reducedMotion="always">{el}</MotionConfig> : el;
}
