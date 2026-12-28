import { useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react";
import { cn } from "../../cn";
import { easeOut, springFirm } from "../../motion";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { useFeelProps, type FeelProps } from "../../feel";

export type AlertTone = "info" | "success" | "warning" | "error";

export type AlertProps = {
  tone?: AlertTone;
  title: ReactNode;
  children?: ReactNode;
  /** Buttons or links under the text. */
  action?: ReactNode;
  /** Show a close button; the alert folds shut and then calls onDismiss. */
  dismissible?: boolean;
  /** Called when it is dismissed. Leave out for no close button. */ onDismiss?: () => void;
  /** "raised" when the alert sits on a white surface rather than on the page ground. */
  surface?: "surface" | "raised";
  /**
   * Space below the alert, in px. It folds away with the alert, so a stack of
   * alerts closes up without a jump. Use this instead of a gap on the parent.
   */
  spaceAfter?: number;
  /** Override any UI text. Merged over `alertLabels`. */
  labels?: Partial<AlertLabels>;
  /** Replace any built-in icon. Merged over `alertIcons`. */
  icons?: Partial<AlertIcons>;
  /** Replaces the tone icon for this alert. `null` hides it. */
  icon?: ReactNode;
  className?: string;
  /** Accessibility features to add for this alert only (`reduceMotion` drops the small shrink as it closes; the tone is always shown by an icon and a spoken word, never colour alone). Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps;

/** Text used by Alert. Pass a partial via `labels` to translate or reword. */
export interface AlertLabels {
  /** Screen-reader prefix for the info tone. */
  info: string;
  /** Screen-reader prefix for the success tone. */
  success: string;
  /** Screen-reader prefix for the warning tone. */
  warning: string;
  /** Screen-reader prefix for the error tone. */
  error: string;
  /** aria-label of the dismiss button. */
  dismiss: string;
}
export const alertLabels: AlertLabels = { info: "Note", success: "Done", warning: "Warning", error: "Error", dismiss: "Dismiss" };

/** Icons used by Alert. Pass a partial via `icons` to swap any of them. */
export interface AlertIcons {
  /** Info tone. */
  info: ReactNode;
  /** Success tone. */
  success: ReactNode;
  /** Warning tone. */
  warning: ReactNode;
  /** Error tone. */
  error: ReactNode;
  /** Dismiss button. */
  close: ReactNode;
}
export const alertIcons: AlertIcons = {
  info: <Info />,
  success: <CircleCheck />,
  warning: <TriangleAlert />,
  error: <CircleAlert />,
  close: <X />,
};

const toneColor: Record<AlertTone, string> = { info: "text-info", success: "text-positive", warning: "text-warning", error: "text-negative" };

/**
 * An inline message about the page or a task. A calm card: the tone lives in
 * the icon, the words carry the message. Dismissing it fades the content, then
 * folds the space shut.
 */
export function Alert(kilnProps: AlertProps) {
  const [{
  tone = "info",
  title,
  children,
  action,
  dismissible,
  onDismiss,
  surface = "surface",
  spaceAfter = 0,
  labels,
  icons,
  icon,
  className,
  accessibilityFeatures,
}, feel] = useFeelProps(kilnProps);
  const { a11y, rootProps } = useA11yProps(accessibilityFeatures, feel);
  const [open, setOpen] = useState(true);
  const l = { ...alertLabels, ...labels };
  const ic = useMemo(() => ({ ...alertIcons, ...icons }), [icons]);
  const toneIcon = icon === undefined ? ic[tone] : icon;
  return (
    <AnimatePresence initial={false} onExitComplete={onDismiss}>
      {open && (
        <motion.div
          key="alert"
          initial={false}
          // A one-off height fold of a single element, so the stack below closes up without a jump.
          exit={{ height: 0, transition: { ...springFirm, delay: 0.1 } }}
          className="overflow-hidden"
          style={{ paddingBottom: spaceAfter }}
        >
          <motion.div
            role={tone === "error" || tone === "warning" ? "alert" : "status"}
            {...rootProps}
            exit={{ opacity: 0, scale: a11y.reduceMotion ? 1 : 0.985, transition: { duration: 0.16, ease: easeOut } }}
            className={cn(
              "flex gap-3 rounded-card border border-line p-4 text-ink",
              surface === "surface" ? "bg-surface" : "bg-raised",
              className,
            )}
          >
            {toneIcon !== null && (
              <span className={cn("grid h-5 shrink-0 place-items-center [&>svg]:size-[18px]", toneColor[tone])} aria-hidden>
                {toneIcon}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold leading-5">
                <span className="sr-only">{l[tone]}: </span>
                {title}
              </p>
              {children && <div className="mt-1 text-[0.84375rem] leading-5 text-muted">{children}</div>}
              {action && <div className="mt-3 flex flex-wrap items-center gap-2">{action}</div>}
            </div>
            {dismissible && (
              <button
                type="button"
                aria-label={l.dismiss}
                onClick={() => setOpen(false)}
                className="k-hit -mr-1.5 -mt-1.5 grid size-8 shrink-0 place-items-center rounded-full [&>svg]:size-4 text-muted transition-colors hover:bg-raised hover:text-ink"
              >
                {ic.close}
              </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
