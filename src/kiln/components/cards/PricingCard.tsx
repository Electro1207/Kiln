import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { cn } from "../../cn";
import { useControllable } from "../../controllable";
import { fade } from "../../motion";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { Button } from "../buttons/Button";
import { NumberTicker } from "../data-display/NumberTicker";
import { useFeelProps, type FeelProps } from "../../feel";

export type Billing = "monthly" | "yearly";

/** Text used by BillingToggle. Pass a partial via `labels` to translate or reword. */
export interface BillingToggleLabels {
  /** aria-label of the radio group. */
  billingPeriod: string;
  /** Option label for monthly billing. */
  monthly: string;
  /** Option label for yearly billing. */
  yearly: string;
}
export const billingToggleLabels: BillingToggleLabels = { billingPeriod: "Billing period", monthly: "Monthly", yearly: "Yearly" };

/** Monthly / yearly switch with a sliding thumb. */
export function BillingToggle(kilnProps: {
  /** Accessibility features to add for this toggle only. Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
  /** Controlled billing period. Leave out to let the toggle keep its own. */
  value?: Billing;
  /** Where an uncontrolled toggle starts. Default `"monthly"`. */
  defaultValue?: Billing;
  /** Called with the new period, controlled or not. */
  onChange?: (b: Billing) => void;
  /** What paying yearly saves, e.g. `"Save 20%"`. */ saving?: string;
  /** Override any UI text. Merged over `billingToggleLabels`. */
  labels?: Partial<BillingToggleLabels>;
} & FeelProps) {
  const [{ value: valueProp, defaultValue = "monthly", onChange: onChangeProp, saving, labels, accessibilityFeatures }, feel] = useFeelProps(kilnProps);
  const l = { ...billingToggleLabels, ...labels };
  const { rootProps } = useA11yProps(accessibilityFeatures, feel);
  const [value, onChange] = useControllable<Billing>(valueProp, defaultValue, onChangeProp);
  const opts: { id: Billing; label: string }[] = [
    { id: "monthly", label: l.monthly },
    { id: "yearly", label: l.yearly },
  ];
  return (
    <div {...rootProps} role="radiogroup" aria-label={l.billingPeriod} className="inline-flex rounded-full bg-active p-1">
      {opts.map((o) => {
        const on = value === o.id;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.id)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") onChange(value === "monthly" ? "yearly" : "monthly");
            }}
            tabIndex={on ? 0 : -1}
            className={cn("relative h-8 rounded-full px-4 text-[0.8125rem] font-medium outline-offset-2 transition-colors focus-visible:outline-2 focus-visible:outline-accent", on ? "text-ink" : "text-muted hover:text-ink")}
          >
            {/* The thumb has no z-index; every label sits on z-[1], so the thumb never covers a label it passes. */}
            <motion.span aria-hidden initial={false} animate={{ opacity: on ? 1 : 0 }} transition={fade} className="pointer-events-none absolute inset-0 bg-elevated" style={{ borderRadius: 999 }} />
            <span className="relative z-[1]">
              {o.label}
              {o.id === "yearly" && saving && <span className="ml-1.5 text-accent">{saving}</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Icons used by PricingCard. Pass a partial via `icons` to replace any. */
export interface PricingCardIcons {
  /** Beside each feature. */
  check: ReactNode;
}
export const pricingCardIcons: PricingCardIcons = { check: <Check /> };

/** Text used by PricingCard. Pass a partial via `labels` to translate or reword. */
export interface PricingCardLabels {
  /** Badge on a `featured` plan. */
  featured: string;
  /** Text after the price; `yearly` is true when the plan is billed yearly and not free. */
  perMonth: (yearly: boolean) => string;
}
export const pricingCardLabels: PricingCardLabels = {
  featured: "Most chosen",
  perMonth: (yearly) => `per month${yearly ? ", billed yearly" : ""}`,
};

export type PricingCardProps = {
  name: string;
  description: string;
  /** Price per month for each billing period. */
  price: Record<Billing, number>;
  /** Which price to show; the figure rolls when it changes. */ billing: Billing;
  /** ISO 4217 code, e.g. `"EUR"`. */ currency?: string;
  /** What the plan includes, one line each. */ features: string[];
  /** Text of the button. */ cta: string;
  /** Marks the plan you recommend. */ featured?: boolean;
  onSelect?: () => void;
  className?: string;
  /** Locale for the price format. Defaults to NumberTicker's. */
  locale?: string;
  /** Override any UI text. Merged over `pricingCardLabels`. */
  labels?: Partial<PricingCardLabels>;
  /** Replace any built-in icon. Merged over `pricingCardIcons`. */
  icons?: Partial<PricingCardIcons>;
  /** Accessibility features to add for this one only (the featured plan is also named in words, so `colourSafe` needs nothing more; `highContrast` thickens its border). Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps;

/** One plan in a pricing table: name, price, features and a call to action. `featured` raises it. */
export function PricingCard(kilnProps: PricingCardProps) {
  const [{ name, description, price, billing, currency = "EUR", features, cta, featured, onSelect, className, locale, labels, icons, accessibilityFeatures }, feel] = useFeelProps(kilnProps);
  const { a11y, rootProps } = useA11yProps(accessibilityFeatures, feel);
  const l = { ...pricingCardLabels, ...labels };
  const ic = { ...pricingCardIcons, ...icons };
  return (
    <div
      {...rootProps}
      className={cn(
        "flex min-w-0 flex-col gap-6 rounded-card border p-6",
        featured ? "border-accent bg-surface" : "border-line bg-surface",
        featured && a11y.highContrast && "border-2",
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-ink">{name}</h3>
          {featured && <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">{l.featured}</span>}
        </div>
        <p className="text-sm text-muted">{description}</p>
      </div>
      <div className="flex items-baseline gap-1.5">
        <NumberTicker
          value={price[billing]}
          locale={locale}
          format={{ style: "currency", currency, maximumFractionDigits: 0 }}
          className="text-[2.5rem] font-medium tracking-tight text-ink"
        />
        <span className="text-sm text-muted">{l.perMonth(price[billing] > 0 && billing === "yearly")}</span>
      </div>
      <Button variant={featured ? "primary" : "secondary"} onClick={onSelect} className="w-full">
        {cta}
      </Button>
      <ul className="flex flex-col gap-2.5 text-sm text-ink">
        {features.map((f) => (
          <li key={f} className="flex gap-2.5">
            <span className="mt-0.5 grid shrink-0 text-accent [&>svg]:size-4" aria-hidden>{ic.check}</span>
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}
