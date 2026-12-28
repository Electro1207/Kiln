import { useState, type ReactNode } from "react";
import { Button } from "../buttons/Button";
import type { AccessibilityFeaturesProp } from "../../a11y";
import { Dialog } from "./Dialog";
import { useFeelProps, type FeelProps } from "../../feel";

/** Text used by AlertDialog. Pass a partial via `labels` to translate or reword. */
export interface AlertDialogLabels {
  /** Default cancel button text when `cancelLabel` is not given. */
  cancel: string;
}
export const alertDialogLabels: AlertDialogLabels = { cancel: "Cancel" };

export type AlertDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description: ReactNode;
  /** Text of the button that goes ahead. */ confirmLabel: string;
  /** Text of the button that backs out. */ cancelLabel?: string;
  /** "danger" paints the confirm button red. */
  tone?: "danger" | "default";
  /** May return a promise; the button shows a spinner until it settles, then the dialog closes. */
  onConfirm: () => void | Promise<void>;
  /** Override any UI text. Merged over `alertDialogLabels`. */
  labels?: Partial<AlertDialogLabels>;
  /** Accessibility features to add for this dialog only; passed to the Dialog (`reduceMotion` fades instead of sliding). Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps;

/** A confirmation that must be answered. Esc and the scrim count as "cancel". */
export function AlertDialog(kilnProps: AlertDialogProps) {
  const [{
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel,
  tone = "default",
  onConfirm,
  labels,
  accessibilityFeatures,
}, feel] = useFeelProps(kilnProps);
  const l = { ...alertDialogLabels, ...labels };
  const [busy, setBusy] = useState(false);

  const confirm = async () => {
    try {
      setBusy(true);
      await onConfirm();
      onOpenChange(false);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => !busy && onOpenChange(v)}
      role="alertdialog"
      size="sm"
      hideClose
      {...feel}
      accessibilityFeatures={accessibilityFeatures}
      title={title}
      description={description}
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)} disabled={busy} data-autofocus>
            {cancelLabel ?? l.cancel}
          </Button>
          <Button variant={tone === "danger" ? "danger" : "primary"} loading={busy} successPulse={false} onClick={confirm}>
            {confirmLabel}
          </Button>
        </>
      }
    />
  );
}
