import { useEffect, useMemo, useRef, useState, type ReactNode, type MouseEvent } from "react";
import { MotionConfig, motion } from "motion/react";
import { cn } from "../../cn";
import { springSnappy } from "../../motion";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { pulseSuccess, useFeelProps, type FeelProps } from "../../feel";

/** Text used by CopyButton. Pass a partial via `labels` to translate or reword. */
export interface CopyButtonLabels {
  /** Idle label (aria-label, or the visible word with `showLabel`). The `label` prop wins. */
  copy: string;
  /** Confirmation shown and announced after copying. The `copiedLabel` prop wins. */
  copied: string;
}
export const copyButtonLabels: CopyButtonLabels = { copy: "Copy", copied: "Copied" };

/** Icons used by CopyButton. Pass a partial via `icons` to replace any. */
export interface CopyButtonIcons {
  /** Idle icon. */
  copy: ReactNode;
  /** Shown after copying. The default tick draws itself each time it mounts. */
  copied: ReactNode;
}
export const copyButtonIcons: CopyButtonIcons = {
  copy: (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="5.5" y="5.5" width="8" height="8" rx="2" />
      <path d="M10.5 3.5v-.5a1.5 1.5 0 0 0-1.5-1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5" strokeLinecap="round" />
    </svg>
  ),
  copied: (
    <svg viewBox="0 0 16 16">
      <motion.path
        d="M3 8.5l3.2 3L13 4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
      />
    </svg>
  ),
};

/** Copies text, on plain HTTP too (where the clipboard API is missing). Resolves to whether it worked. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const back = document.activeElement as HTMLElement | null;
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { /* blocked */ }
    area.remove();
    back?.focus({ preventScroll: true });
    return ok;
  }
}

/** A button that copies text to the clipboard and confirms in place. */
export function CopyButton(kilnProps: {
  value: string;
  label?: string;
  /** Text shown for a moment after copying. */ copiedLabel?: string;
  className?: string;
  /** Show the word next to the icon. */
  showLabel?: boolean;
  /** Override any UI text. Merged over `copyButtonLabels`. */
  labels?: Partial<CopyButtonLabels>;
  /** Replace any built-in icon. Merged over `copyButtonIcons`. */
  icons?: Partial<CopyButtonIcons>;
  /** Accessibility features to add for this button only. `reduceMotion` removes the press scale and icon swap movement; `extendedTime` keeps "Copied" three times longer; `screenReaderHints` is not needed (the result is always announced). Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps) {
  const [{
  value, label: labelProp, copiedLabel: copiedLabelProp, className, showLabel = false, labels, icons, accessibilityFeatures,
}, feel] = useFeelProps(kilnProps);
  const { a11y, rootProps } = useA11yProps(accessibilityFeatures, feel, { height: 32 });
  const l = { ...copyButtonLabels, ...labels };
  const ic = useMemo(() => ({ ...copyButtonIcons, ...icons }), [icons]);
  const [count, setCount] = useState(0);
  const label = labelProp ?? l.copy;
  const copiedLabel = copiedLabelProp ?? l.copied;
  const [copied, setCopied] = useState(false);
  const t = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(t.current), []);
  const copy = async (e: MouseEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    // Only a copy that happened gets a tick.
    if (!(await copyText(value))) return;
    pulseSuccess(el);
    setCopied(true);
    setCount((n) => n + 1);
    window.clearTimeout(t.current);
    t.current = window.setTimeout(() => setCopied(false), a11y.extendedTime ? 4800 : 1600);
  };
  const el = (
    <motion.button
      type="button"
      onClick={copy}
      {...rootProps}
      transition={springSnappy}
      aria-label={showLabel ? undefined : copied ? copiedLabel : label}
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-control px-2 text-[0.8125rem] font-medium transition-colors duration-200",
        copied ? "text-positive" : "text-muted hover:bg-raised hover:text-ink",
        className,
      )}
    >
      {/* Both icons share one cell and cross-fade: nothing ever reflows during the swap. */}
      <span className="grid size-4 shrink-0 [&>*]:[grid-area:1/1]">
        <span
          className="k-swap grid [&>svg]:size-4"
          aria-hidden
          data-on={!copied || undefined}
        >
          {ic.copy}
        </span>
        <span
          key={count}
          className="k-swap grid [&>svg]:size-4"
          aria-hidden
          data-on={copied || undefined}
        >
          {ic.copied}
        </span>
      </span>
      {showLabel && (
        <span className="grid overflow-hidden text-left [&>*]:[grid-area:1/1]">
          <motion.span initial={false} animate={{ opacity: copied ? 0 : 1, y: copied ? -8 : 0 }} transition={{ ...springSnappy, opacity: { duration: copied ? 0.1 : 0.2 } }} aria-hidden={copied}>
            {label}
          </motion.span>
          <motion.span initial={false} animate={{ opacity: copied ? 1 : 0, y: copied ? 0 : 8 }} transition={{ ...springSnappy, opacity: { duration: copied ? 0.2 : 0.1 } }} aria-hidden={!copied}>
            {copiedLabel}
          </motion.span>
        </span>
      )}
      <span className="sr-only" aria-live="polite">{copied ? copiedLabel : ""}</span>
    </motion.button>
  );
  return a11y.reduceMotion ? <MotionConfig reducedMotion="always">{el}</MotionConfig> : el;
}
