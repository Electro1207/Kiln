import { useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Ban, Check, ChevronDown, Loader2, ShieldQuestion, Wrench } from "lucide-react";
import { cn } from "../../cn";
import { fade, springFirm } from "../../motion";
import { Button } from "../buttons/Button";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { useFeelProps, type FeelProps } from "../../feel";

export type ToolCallState = "pending" | "running" | "done" | "denied";

/** Text used by ToolCall. Pass a partial via `labels` to translate or reword. */
export interface ToolCallLabels {
  /** Status chip while waiting for the person to decide. */
  pending: string;
  /** Status chip while the tool runs. */
  running: string;
  /** Status chip once the tool has finished. */
  done: string;
  /** Status chip after the person denied the call. */
  denied: string;
  /** Approve button. */
  approve: string;
  /** Deny button. */
  deny: string;
}
export const toolCallLabels: ToolCallLabels = { pending: "Needs approval", running: "Running", done: "Completed", denied: "Denied", approve: "Approve", deny: "Deny" };

/** Icons used by ToolCall. Pass a partial via `icons` to replace any. */
export interface ToolCallIcons {
  /** Tool badge at the left. */
  tool: ReactNode;
  /** Status chip while waiting for approval. */
  pending: ReactNode;
  /** Status chip while running; it spins. */
  running: ReactNode;
  /** Status chip once finished. */
  done: ReactNode;
  /** Status chip after a denial. */
  denied: ReactNode;
  /** The chevron at the right. */
  expand: ReactNode;
}
export const toolCallIcons: ToolCallIcons = {
  tool: <Wrench />,
  pending: <ShieldQuestion />,
  running: <Loader2 />,
  done: <Check />,
  denied: <Ban />,
  expand: <ChevronDown />,
};

export type ToolCallProps = {
  /** The tool's name, e.g. open_pod_bay_doors. */
  name: string;
  /** One line on what it will do, in plain words. */
  summary: string;
  /** The arguments the tool would run with, shown as names and values. */ args: Record<string, string | number | boolean>;
  /** Where the call is: waiting for an answer, running, done or denied. */ state: ToolCallState;
  /** Shown once the tool has run or was denied. */
  result?: ReactNode;
  /** Called when the person allows the call. */ onApprove?: () => void;
  /** Called when the person refuses it. */ onDeny?: () => void;
  className?: string;
  /** Override any UI text. Merged over `toolCallLabels`. */
  labels?: Partial<ToolCallLabels>;
  /** Replace any built-in icon. Merged over `toolCallIcons`. */
  icons?: Partial<ToolCallIcons>;
  /** Accessibility features to add for this component only (`reduceMotion` and `calm` fold the body at once and stop the status spinner). Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps;

const states: Record<ToolCallState, { tone: string; spin?: boolean }> = {
  pending: { tone: "bg-warning-soft text-warning" },
  running: { tone: "bg-info-soft text-info", spin: true },
  done: { tone: "bg-positive-soft text-positive" },
  denied: { tone: "bg-active text-muted" },
};

/**
 * A tool the assistant wants to use, shown before it runs. Its arguments are
 * laid out plainly; Approve or Deny decides. The status chip cross-fades and
 * the result folds in below.
 */
export function ToolCall(kilnProps: ToolCallProps) {
  const [{ name, summary, args, state, result, onApprove, onDeny, className, labels, icons, accessibilityFeatures }, feel] = useFeelProps(kilnProps);
  const { a11y, rootProps } = useA11yProps(accessibilityFeatures, feel);
  const still = a11y.calm || a11y.reduceMotion;
  const l = { ...toolCallLabels, ...labels };
  const ic = useMemo(() => ({ ...toolCallIcons, ...icons }), [icons]);
  const [open, setOpen] = useState(true);
  return (
    <div {...rootProps} className={cn("overflow-hidden rounded-card border border-line bg-surface", className)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-raised focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
      >
        <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-raised text-muted"><span className="grid [&>svg]:size-4" aria-hidden>{ic.tool}</span></span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-mono text-[0.8125rem] font-medium">{name}</span>
          <span className="block truncate text-[0.8125rem] text-muted">{summary}</span>
        </span>
        {/* Every status chip sits in one cell; the cell keeps the widest, so nothing shifts. */}
        <span role="status" className="grid shrink-0 justify-items-end [&>*]:[grid-area:1/1]">
          {(Object.keys(states) as ToolCallState[]).map((k) => (
            <motion.span
              key={k}
              initial={false}
              animate={{ opacity: k === state ? 1 : 0 }}
              transition={fade}
              aria-hidden={k !== state}
              className={cn("inline-flex h-6 items-center gap-1.5 whitespace-nowrap rounded-full px-2 text-xs font-medium", states[k].tone)}
            >
              <span className={cn("grid [&>svg]:size-3.5", states[k].spin && !still && "animate-spin")} aria-hidden>{ic[k]}</span>
              {l[k]}
            </motion.span>
          ))}
        </span>
        <span className={cn("grid shrink-0 text-muted transition-transform duration-300 ease-out-soft [&>svg]:size-4", open && "rotate-180")} aria-hidden>{ic.expand}</span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            // One-off fold (allowed height animation): the details opening or closing.
            transition={still ? { duration: 0 } : { height: springFirm, opacity: fade }}
            className="overflow-hidden"
          >
            <div className="border-t border-line px-4 pb-4 pt-3">
              <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-[0.8125rem]">
                {Object.entries(args).map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt className="font-mono text-muted">{k}</dt>
                    <dd className="min-w-0 break-words font-mono text-ink">{typeof v === "string" ? `"${v}"` : String(v)}</dd>
                  </div>
                ))}
              </dl>

              <AnimatePresence initial={false} mode="wait">
                {state === "pending" ? (
                  <motion.div key="ask" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={fade} className="mt-4 flex flex-wrap gap-2">
                    <Button size="sm" onClick={onApprove}>{l.approve}</Button>
                    <Button size="sm" variant="secondary" onClick={onDeny}>{l.deny}</Button>
                  </motion.div>
                ) : result && state !== "running" ? (
                  <motion.div key="result" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={fade} className="mt-4 rounded-[10px] bg-raised px-3 py-2.5 text-[0.84375rem] leading-5">
                    {result}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
