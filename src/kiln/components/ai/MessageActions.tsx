import { useMemo, type ReactNode } from "react";
import { motion, useAnimate } from "motion/react";
import { RefreshCw, ThumbsDown, ThumbsUp } from "lucide-react";
import { cn } from "../../cn";
import { useControllable } from "../../controllable";
import { springSoft } from "../../motion";
import { CopyButton, copyButtonIcons } from "../buttons/CopyButton";
import { Tooltip } from "../overlays/Tooltip";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { CONTROL_FIT, useFeelProps, type FeelProps } from "../../feel";

/** Text used by MessageActions. Pass a partial via `labels` to translate or reword. */
export interface MessageActionsLabels {
  /** Tooltip of the copy button. */
  copy: string;
  /** Confirmation announced after copying. */
  copied: string;
  /** Tooltip and aria-label of the thumbs-up button. */
  goodAnswer: string;
  /** Tooltip and aria-label of the thumbs-down button. */
  badAnswer: string;
  /** Tooltip and aria-label of the regenerate button. */
  regenerate: string;
  /** Name of the row of buttons, read by screen readers. */
  actions: string;
}
export const messageActionsLabels: MessageActionsLabels = { copy: "Copy", copied: "Copied", goodAnswer: "Good answer", badAnswer: "Bad answer", regenerate: "Regenerate", actions: "Message actions" };

/** Icons used by MessageActions. Pass a partial via `icons` to replace any. */
export interface MessageActionsIcons {
  /** Thumbs-up button; it fills when chosen. */
  good: ReactNode;
  /** Thumbs-down button; it fills when chosen. */
  bad: ReactNode;
  /** Regenerate button; it turns once when pressed. */
  regenerate: ReactNode;
  /** Passed to the copy button as `copy` and `copied`. */
  copy: ReactNode;
  copied: ReactNode;
}
export const messageActionsIcons: MessageActionsIcons = {
  good: <ThumbsUp />,
  bad: <ThumbsDown />,
  regenerate: <RefreshCw />,
  copy: copyButtonIcons.copy,
  copied: copyButtonIcons.copied,
};

export type MessageActionsProps = {
  /** The answer's plain text, for Copy. */
  text: string;
  /** Called when a new answer is asked for. Leave out to hide the button. */ onRegenerate?: () => void;
  /** Controlled rating, or `null` for none. Leave out to let the row keep its own. */
  value?: "up" | "down" | null;
  /** Where the uncontrolled rating starts. Default none. */
  defaultValue?: "up" | "down" | null;
  /** Called with the new rating, controlled or not. */
  onFeedback?: (v: "up" | "down" | null) => void;
  className?: string;
  /** Override any UI text. Merged over `messageActionsLabels`. */
  labels?: Partial<MessageActionsLabels>;
  /** Replace any built-in icon. Merged over `messageActionsIcons`. */
  icons?: Partial<MessageActionsIcons>;
  /** Accessibility features to add for this component only (`reduceMotion` and `calm` stop the regenerate icon turning). Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps;

const btn = "relative grid size-8 place-items-center rounded-full text-muted transition-colors hover:bg-raised hover:text-ink focus-visible:outline-2 focus-visible:outline-accent";

/**
 * The row under an answer: copy, rate it up or down, or ask again. A rating
 * fills its icon (a fade, not a jump) and the other one clears.
 */
export function MessageActions(kilnProps: MessageActionsProps) {
  const [{ text, onRegenerate, value, defaultValue = null, onFeedback, className, labels, icons, accessibilityFeatures }, feel] = useFeelProps(kilnProps);
  const { a11y, rootProps } = useA11yProps(accessibilityFeatures, feel, CONTROL_FIT);
  const l = { ...messageActionsLabels, ...labels };
  const ic = useMemo(() => ({ ...messageActionsIcons, ...icons }), [icons]);
  const [vote, setVote] = useControllable<"up" | "down" | null>(value, defaultValue, onFeedback);
  const [spin, animate] = useAnimate<HTMLSpanElement>();
  const set = (v: "up" | "down") => {
    const next = vote === v ? null : v;
    setVote(next);
  };
  return (
    <div {...rootProps} role="group" aria-label={l.actions} className={cn("flex items-center gap-0.5", className)}>
      <Tooltip content={l.copy}>
        <span className="inline-flex">
          <CopyButton value={text} label={l.copy} copiedLabel={l.copied} icons={{ copy: ic.copy, copied: ic.copied }} className="size-8 justify-center rounded-full px-0" />
        </span>
      </Tooltip>
      {(["up", "down"] as const).map((v) => {
        const icon = v === "up" ? ic.good : ic.bad;
        const on = vote === v;
        return (
          <Tooltip key={v} content={v === "up" ? l.goodAnswer : l.badAnswer}>
            <motion.button type="button" aria-label={v === "up" ? l.goodAnswer : l.badAnswer} aria-pressed={on} onClick={() => set(v)}  transition={springSoft} className={cn(btn, on && "text-ink")}>
              <span className="grid [&>*]:[grid-area:1/1] [&_svg]:size-4" aria-hidden>
                <span className="grid">{icon}</span>
                <span data-on={on || undefined} className="k-swap grid [&>svg]:fill-current">
                  {icon}
                </span>
              </span>
            </motion.button>
          </Tooltip>
        );
      })}
      {onRegenerate && (
        <Tooltip content={l.regenerate}>
          <motion.button
            type="button"
            aria-label={l.regenerate}
            transition={springSoft}
            className={btn}
            onClick={() => {
              if (spin.current && !a11y.reduceMotion && !a11y.calm) animate(spin.current, { rotate: [0, 360] }, { duration: 0.6, ease: [0.65, 0, 0.35, 1] });
              onRegenerate();
            }}
          >
            <span ref={spin} className="grid [&>svg]:size-4" aria-hidden>{ic.regenerate}</span>
          </motion.button>
        </Tooltip>
      )}
    </div>
  );
}
