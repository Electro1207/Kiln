import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useControllable } from "../../controllable";
import { easeOut, fade, springFirm, springSoft } from "../../motion";
import { Button } from "../buttons/Button";
import { Switch } from "../choice-controls/Switch";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { Portal } from "../shared/useOverlay";
import { useFeelProps, type FeelProps } from "../../feel";

export type ConsentCategory = {
  id: string;
  label: string;
  description: string;
  /** Always on and cannot be switched off. */
  required?: boolean;
};

export type ConsentChoice = Record<string, boolean>;

/** Text used by CookieConsent. Pass a partial via `labels` to translate or reword. */
export interface CookieConsentLabels {
  /** Default heading when `title` is not given. */
  title: string;
  /** aria-label of the dialog. */
  dialog: string;
  /** Primary button when the categories are closed. */
  acceptAll: string;
  /** Secondary button when the categories are closed. */
  rejectAll: string;
  /** Primary button when the categories are open. */
  save: string;
  /** Ghost button that opens the categories. */
  choose: string;
  /** Ghost button that closes the categories. */
  back: string;
}
export const cookieConsentLabels: CookieConsentLabels = {
  title: "Cookies",
  dialog: "Cookie preferences",
  acceptAll: "Accept all",
  rejectAll: "Reject all",
  save: "Save choices",
  choose: "Choose",
  back: "Back",
};

export type CookieConsentProps = {
  /** Controlled visibility. Leave out to let the card show itself and hide after a decision. */
  open?: boolean;
  /** Whether the uncontrolled card starts visible. Default true. */
  defaultOpen?: boolean;
  /** Called when the card wants to hide, which is after a decision. */
  onOpenChange?: (open: boolean) => void;
  /** The kinds of cookies people can choose between. */ categories: ConsentCategory[];
  /** Controlled category choices. Leave out to let the card keep its own. */
  value?: ConsentChoice;
  /** Where the uncontrolled choices start. Default only the required categories on. */
  defaultValue?: ConsentChoice;
  /** Called when a category is switched, controlled or not. */
  onChange?: (choice: ConsentChoice) => void;
  /** Called with the choice made. */ onDecide: (choice: ConsentChoice) => void;
  title?: ReactNode;
  children?: ReactNode;
  /** A link to the full policy. */
  policy?: ReactNode;
  /** Override any UI text. Merged over `cookieConsentLabels`. */
  labels?: Partial<CookieConsentLabels>;
  /** Accessibility features to add for this card only (`reduceMotion` fades it in place without sliding or folding the category list; Accept and Reject always have equal weight). Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps;

/**
 * A consent card in the bottom corner. Equal weight for Accept and Reject;
 * "Choose" opens the categories in place, the card growing upwards.
 */
export function CookieConsent(kilnProps: CookieConsentProps) {
  const [{
  open: openProp, defaultOpen = true, onOpenChange, categories, value, defaultValue, onChange, onDecide, title, children, policy, labels, accessibilityFeatures,
}, feel] = useFeelProps(kilnProps);
  const { a11y, rootProps } = useA11yProps(accessibilityFeatures, feel);
  const l = { ...cookieConsentLabels, ...labels };
  const [manage, setManage] = useState(false);
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
  const [choice, setChoice] = useControllable<ConsentChoice>(
    value,
    defaultValue ?? Object.fromEntries(categories.map((c) => [c.id, !!c.required])),
    onChange,
  );
  const all = (v: boolean) => Object.fromEntries(categories.map((c) => [c.id, c.required ? true : v]));
  const decide = (c: ConsentChoice) => {
    onDecide(c);
    setOpen(false);
  };

  return (
    <Portal>
      <AnimatePresence>
        {open && (
          <motion.section
            key="consent"
            role="dialog"
            aria-label={l.dialog}
            {...rootProps}
            initial={{ opacity: 0, y: a11y.reduceMotion ? 0 : 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: a11y.reduceMotion ? 0 : 24, transition: { duration: 0.24, ease: easeOut } }}
            transition={springSoft}
            className="fixed inset-x-3 bottom-3 z-[65] rounded-[14px] border border-line bg-surface p-4 text-ink shadow-float sm:inset-x-auto sm:bottom-5 sm:left-5 sm:w-[380px] sm:p-5"
          >
            <h2 className="text-[0.9375rem] font-semibold leading-6">{title ?? l.title}</h2>
            {children && <div className="mt-1 text-[0.84375rem] leading-5 text-muted">{children}</div>}

            <AnimatePresence initial={false}>
              {manage && (
                <motion.div
                  key="manage"
                  // A one-off height fold of one list inside this card (allowed); skipped for reduced motion.
                  initial={a11y.reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1, transition: { height: springFirm, opacity: { ...fade, delay: 0.08 } } }}
                  exit={{ height: 0, opacity: 0, transition: { height: { ...springFirm, delay: 0.06 }, opacity: { duration: 0.12 } } }}
                  className="-mx-1 overflow-hidden px-1"
                >
                  <ul className="mt-4 space-y-3">
                    {categories.map((c) => (
                      <li key={c.id}>
                        <Switch
                          labelFirst
                          size="sm"
                          checked={!!choice[c.id]}
                          disabled={c.required}
                          onCheckedChange={(v) => setChoice({ ...choice, [c.id]: v })}
                          label={c.label}
                          description={c.description}
                          className="w-full"
                        />
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {manage ? (
                <Button size="sm" onClick={() => decide(choice)} className="flex-1 sm:flex-none">
                  {l.save}
                </Button>
              ) : (
                <>
                  <Button size="sm" onClick={() => decide(all(true))} className="flex-1 sm:flex-none">{l.acceptAll}</Button>
                  <Button size="sm" variant="secondary" onClick={() => decide(all(false))} className="flex-1 sm:flex-none">{l.rejectAll}</Button>
                </>
              )}
              <Button size="sm" variant="ghost" onClick={() => setManage((m) => !m)} aria-expanded={manage}>
                {manage ? l.back : l.choose}
              </Button>
              {policy && <span className="ml-auto text-[0.8125rem]">{policy}</span>}
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </Portal>
  );
}
