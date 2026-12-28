import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, CreditCard, Lock, Tag as TagIcon } from "lucide-react";
import { cn } from "../../cn";
import { easeOut, fade, springSnappy } from "../../motion";
import { TextField } from "../text-input/TextField";
import { RadioGroup } from "../choice-controls/RadioGroup";
import { Select, type SelectOption } from "../pickers/Select";
import { Button } from "../buttons/Button";
import { cartTotals, formatMoney, type CartLine } from "./commerce";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { useFeelProps, type FeelProps } from "../../feel";

export type DeliveryOption = {
  id: string;
  label: string;
  description: string;
  /** Cents. */
  price: number;
  /** Free at or above this subtotal (cents). */
  freeAt?: number;
};

export type Promo = { code: string; rate: number; label: string };

export type CheckoutDetails = {
  email: string;
  name: string;
  address: string;
  city: string;
  postcode: string;
  country: string;
  delivery: string;
  promo: string | null;
};

/** Text used by CheckoutForm. Pass a partial via `labels` to translate or reword. */
export interface CheckoutFormLabels {
  /** Section headings. */
  contact: string;
  shippingAddress: string;
  delivery: string;
  payment: string;
  /** Contact fields. */
  email: string;
  emailHint: string;
  fullName: string;
  address: string;
  city: string;
  postcode: string;
  country: string;
  /** Group label of the delivery radio cards. */
  deliveryMethod: string;
  /** Aside shown on a free delivery option and the free shipping total. */
  free: string;
  /** Validation errors. */
  emailError: string;
  nameError: string;
  addressError: string;
  cityError: string;
  postcodeError: string;
  /** Submit button text, given the formatted total. */
  placeOrder: (total: string) => string;
  /** Submit button text once the order is placed. */
  orderPlaced: string;
  /** Status message after the order is placed. */
  orderPlacedNote: string;
  /** aria-label of the summary sidebar. */
  orderSummary: string;
  /** Heading of the summary (wide screens). */
  orderSummaryTitle: string;
  /** Phone summary toggle texts. */
  showSummary: string;
  hideSummary: string;
  /** Promo field aria-label and placeholder. */
  promoCode: string;
  /** Promo apply button. */
  apply: string;
  /** Promo error. */
  promoError: string;
  /** Promo remove button. */
  remove: string;
  /** Summary rows. */
  subtotal: string;
  shippingRow: (method: string) => string;
  tax: string;
  total: string;
  /** Demo card texts. */
  demoBanner: string;
  demoCardGroup: string;
  cardNumber: string;
  demoExpiryGroup: string;
  expiry: string;
  demoCodeGroup: string;
  securityCode: string;
  demoNote: string;
}
export const checkoutFormLabels: CheckoutFormLabels = {
  contact: "Contact",
  shippingAddress: "Shipping address",
  delivery: "Delivery",
  payment: "Payment",
  email: "Email",
  emailHint: "Your receipt and tracking go here.",
  fullName: "Full name",
  address: "Address",
  city: "Town or city",
  postcode: "Postcode",
  country: "Country",
  deliveryMethod: "Delivery method",
  free: "Free",
  emailError: "Enter an email we can send the receipt to.",
  nameError: "Who is this going to?",
  addressError: "Add a street address.",
  cityError: "Add a town or city.",
  postcodeError: "Add a postcode.",
  placeOrder: (total) => `Place order · ${total}`,
  orderPlaced: "Order placed",
  orderPlacedNote: "Order placed. This is a demo, so nothing was charged and nothing will ship.",
  orderSummary: "Order summary",
  orderSummaryTitle: "Order summary",
  showSummary: "Show order summary",
  hideSummary: "Hide order summary",
  promoCode: "Promo code",
  apply: "Apply",
  promoError: "That code doesn't work here. These aren't the codes you're looking for.",
  remove: "Remove",
  subtotal: "Subtotal",
  shippingRow: (method) => `Shipping · ${method}`,
  tax: "Tax",
  total: "Total",
  demoBanner: "Demo — no payment is taken",
  demoCardGroup: "Demo card number, not editable",
  cardNumber: "Card number",
  demoExpiryGroup: "Demo expiry, not editable",
  expiry: "Expiry",
  demoCodeGroup: "Demo security code, not editable",
  securityCode: "Security code",
  demoNote: "These fields are pictures of fields. Put your payment provider's secure fields here.",
};

/**
 * Contact, address, delivery and a payment step beside a summary that stays
 * in view. The payment fields are display only: this component never takes
 * card details. Wire a real payment provider's own fields in their place.
 */
export interface CheckoutFormIcons {
  /** Place-order button and the demo-card banner. */
  secure: ReactNode;
  /** Beside the demo card number. */
  card: ReactNode;
  /** Inside the promo code field. */
  promo: ReactNode;
  /** Chevron on the mobile summary toggle; turns over when open. */
  expand: ReactNode;
}
export const checkoutFormIcons: CheckoutFormIcons = { secure: <Lock />, card: <CreditCard />, promo: <TagIcon />, expand: <ChevronDown /> };

export function CheckoutForm(kilnProps: {
  /** What is being bought. */ lines: CartLine[];
  /** The delivery choices, with prices. */ delivery: DeliveryOption[];
  /** The countries you ship to. */ countries: SelectOption[];
  /** Tax as a fraction, e.g. `0.2` for 20%. */ taxRate: number;
  /** ISO 4217 code, e.g. `"EUR"`. */ currency?: string;
  /** Return the promo for a code, or null if it isn't valid. */
  checkPromo: (code: string) => Promo | null;
  /** Called with everything entered. Return a promise and the button waits for it. */ onPlaceOrder: (details: CheckoutDetails) => Promise<void>;
  /** Your payment provider's fields. Without it, a clearly marked demo card shows. */
  paymentSlot?: ReactNode;
  /** Override any UI text. Merged over `checkoutFormLabels`. */
  labels?: Partial<CheckoutFormLabels>;
  /** Replace any built-in icon. Merged over `checkoutFormIcons`. */
  icons?: Partial<CheckoutFormIcons>;
  /** Accessibility features to add for this form only. Calm and reduced motion open the phone summary without the height fold. Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps) {
  const [{
  lines, delivery, countries, taxRate, currency = "USD", checkPromo, onPlaceOrder, paymentSlot, labels, icons, accessibilityFeatures,
}, feel] = useFeelProps(kilnProps);
  const { a11y, rootProps } = useA11yProps(accessibilityFeatures, feel);
  const still = a11y.reduceMotion || a11y.calm;
  const l = { ...checkoutFormLabels, ...labels };
  const ic = useMemo(() => ({ ...checkoutFormIcons, ...icons }), [icons]);
  const [f, setF] = useState({ email: "", name: "", address: "", city: "", postcode: "", country: countries[0]?.value ?? "" });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof f, string>>>({});
  const [method, setMethod] = useState(delivery[0].id);
  const [promo, setPromo] = useState<Promo | null>(null);
  const [state, setState] = useState<"idle" | "placing" | "done">("idle");

  const opt = delivery.find((d) => d.id === method) ?? delivery[0];
  const t = cartTotals(lines, { shipping: opt.price, freeShippingAt: opt.freeAt, taxRate, discountRate: promo?.rate });
  const money = (n: number) => formatMoney(n, currency);
  const set = (k: keyof typeof f) => (v: string) => { setF((s) => ({ ...s, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })); };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) next.email = l.emailError;
    if (!f.name.trim()) next.name = l.nameError;
    if (!f.address.trim()) next.address = l.addressError;
    if (!f.city.trim()) next.city = l.cityError;
    if (!f.postcode.trim()) next.postcode = l.postcodeError;
    setErrors(next);
    if (Object.keys(next).length) return;
    setState("placing");
    await onPlaceOrder({ ...f, delivery: method, promo: promo?.code ?? null });
    setState("done");
  };

  const summary = <Summary lines={lines} t={t} money={money} promo={promo} setPromo={setPromo} checkPromo={checkPromo} shippingLabel={opt.label} l={l} ic={ic} />;

  return (
    <form {...rootProps} onSubmit={submit} noValidate className="@container w-full">
      <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-[minmax(0,1fr)_380px] @4xl:items-start @4xl:gap-10">
      <MobileSummary total={money(t.total)} l={l} ic={ic} still={still}>{summary}</MobileSummary>

      <div className="flex min-w-0 flex-col gap-8">
        <Section title={l.contact}>
          <TextField label={l.email} type="email" autoComplete="email" value={f.email} onChange={(e) => set("email")(e.target.value)} error={errors.email} hint={l.emailHint} />
        </Section>

        <Section title={l.shippingAddress}>
          <TextField label={l.fullName} autoComplete="name" value={f.name} onChange={(e) => set("name")(e.target.value)} error={errors.name} />
          <TextField label={l.address} autoComplete="street-address" value={f.address} onChange={(e) => set("address")(e.target.value)} error={errors.address} />
          <div className="grid grid-cols-1 gap-4 @xl:grid-cols-2">
            <TextField label={l.city} autoComplete="address-level2" value={f.city} onChange={(e) => set("city")(e.target.value)} error={errors.city} />
            <TextField label={l.postcode} autoComplete="postal-code" value={f.postcode} onChange={(e) => set("postcode")(e.target.value)} error={errors.postcode} />
          </div>
          <Select label={l.country} options={countries} value={f.country} onChange={set("country")} />
        </Section>

        <Section title={l.delivery}>
          <RadioGroup
            label={l.deliveryMethod}
            variant="card"
            columns={delivery.length >= 3 ? 3 : 2}
            value={method}
            onChange={setMethod}
            options={delivery.map((d) => {
              const free = d.freeAt != null && t.subtotal >= d.freeAt;
              return { value: d.id, label: d.label, description: d.description, aside: free || d.price === 0 ? l.free : money(d.price) };
            })}
          />
        </Section>

        <Section title={l.payment}>
          {paymentSlot ?? <DemoCard l={l} ic={ic} />}
        </Section>

        <div className="flex flex-col gap-3">
          <Button type="submit" size="lg" loading={state === "placing"} disabled={state === "done"} className="w-full" leading={ic.secure}>
            {state === "done" ? l.orderPlaced : l.placeOrder(money(t.total))}
          </Button>
          <AnimatePresence initial={false}>
            {state === "done" && (
              <motion.p key="done" role="status" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, ease: easeOut }} className="rounded-card bg-positive-soft px-4 py-3 text-sm text-positive">
                {l.orderPlacedNote}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <aside className="hidden @4xl:sticky @4xl:top-6 @4xl:block" aria-label={l.orderSummary}>
        <div className="rounded-sheet bg-surface p-5">{summary}</div>
      </aside>
      </div>
    </form>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h3 className="text-base font-semibold text-ink">{title}</h3>
      {children}
    </section>
  );
}

/** Looks like card fields so the flow reads true, but holds no inputs at all. */
function DemoCard({ l, ic }: { l: CheckoutFormLabels; ic: CheckoutFormIcons }) {
  const box = "flex h-10 items-center gap-2 rounded-control border border-line bg-raised px-3 text-sm text-muted tabular";
  return (
    <div className="flex flex-col gap-4 rounded-card bg-surface p-4">
      <p className="flex items-center gap-2 rounded-control bg-warning-soft px-3 py-2 text-[0.8125rem] font-medium text-warning">
        <span className="inline-flex shrink-0 [&>svg]:size-3.5" aria-hidden>{ic.secure}</span> {l.demoBanner}
      </p>
      <div className="flex flex-col gap-2" aria-label={l.demoCardGroup} role="group">
        <span className="text-sm font-medium text-ink">{l.cardNumber}</span>
        <div className={box} aria-readonly="true"><span className="inline-flex shrink-0 [&>svg]:size-4" aria-hidden>{ic.card}</span> 4242 4242 4242 4242</div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2" role="group" aria-label={l.demoExpiryGroup}>
          <span className="text-sm font-medium text-ink">{l.expiry}</span>
          <div className={box} aria-readonly="true">10 / 28</div>
        </div>
        <div className="flex flex-col gap-2" role="group" aria-label={l.demoCodeGroup}>
          <span className="text-sm font-medium text-ink">{l.securityCode}</span>
          <div className={box} aria-readonly="true">•••</div>
        </div>
      </div>
      <p className="text-[0.8125rem] text-muted">{l.demoNote}</p>
    </div>
  );
}

function Summary({ lines, t, money, promo, setPromo, checkPromo, shippingLabel, l, ic }: {
  l: CheckoutFormLabels;
  ic: CheckoutFormIcons;
  lines: CartLine[];
  t: ReturnType<typeof cartTotals>;
  money: (n: number) => string;
  promo: Promo | null;
  setPromo: (p: Promo | null) => void;
  checkPromo: (code: string) => Promo | null;
  shippingLabel: string;
}) {
  const [code, setCode] = useState("");
  const [err, setErr] = useState<string | undefined>();
  const apply = () => {
    const p = checkPromo(code.trim());
    if (p) { setPromo(p); setErr(undefined); setCode(""); }
    else setErr(l.promoError);
  };
  return (
    <div className="flex flex-col gap-5">
      {/* On a phone the fold's toggle already says "order summary". */}
      <h3 className="hidden text-base font-semibold text-ink @4xl:block">{l.orderSummaryTitle}</h3>
      <ul className="flex flex-col gap-3.5">
        {lines.map((ln) => (
          <li key={ln.id} className="flex items-center gap-3">
            <span className="relative shrink-0">
              <img decoding="async" src={ln.image.src} alt="" className="size-14 rounded-[10px] bg-raised object-cover" />
              <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-btn-secondary text-[0.6875rem] font-medium text-btn-secondary-ink tabular">{ln.quantity}</span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-ink">{ln.name}</span>
              {ln.variant && <span className="block truncate text-[0.8125rem] text-muted">{ln.variant}</span>}
            </span>
            <span className="shrink-0 text-sm text-ink tabular">{money(ln.price * ln.quantity)}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-start gap-2">
        <TextField
          aria-label={l.promoCode}
          placeholder={l.promoCode}
          leading={ic.promo}
          value={code}
          onChange={(e) => { setCode(e.target.value.toUpperCase()); setErr(undefined); }}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); apply(); } }}
          error={err}
          containerClassName="flex-1"
        />
        <Button type="button" variant="secondary" onClick={apply} disabled={!code.trim()}>{l.apply}</Button>
      </div>
      <dl className="flex flex-col gap-2 text-sm">
        <Line label={l.subtotal} value={money(t.subtotal)} />
        <AnimatePresence initial={false}>
          {promo && (
            <motion.div key="promo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={fade} className="flex items-baseline justify-between gap-4">
              <dt className="flex items-center gap-2 text-muted">
                {promo.label}
                <button type="button" onClick={() => setPromo(null)} className="text-[0.8125rem] text-accent hover:underline">{l.remove}</button>
              </dt>
              <dd className="text-positive tabular">−{money(t.discount)}</dd>
            </motion.div>
          )}
        </AnimatePresence>
        <Line label={l.shippingRow(shippingLabel)} value={t.shipping === 0 ? l.free : money(t.shipping)} />
        <Line label={l.tax} value={money(t.tax)} />
        <div className="mt-1 flex items-baseline justify-between gap-4 pt-2 text-base font-semibold text-ink">
          <dt>{l.total}</dt>
          <dd className="tabular">{money(t.total)}</dd>
        </div>
      </dl>
    </div>
  );
}

function Line({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="min-w-0 truncate text-muted">{label}</dt>
      <dd className="shrink-0 text-ink tabular">{value}</dd>
    </div>
  );
}

function MobileSummary({ total, children, l, ic, still }: { total: string; children: ReactNode; l: CheckoutFormLabels; ic: CheckoutFormIcons; still: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-sheet bg-surface @4xl:hidden">
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between gap-3 rounded-sheet px-4 py-3.5 text-sm focus-visible:outline-2 focus-visible:outline-accent">
        <span className="flex items-center gap-2 font-medium text-accent">
          {open ? l.hideSummary : l.showSummary}
          <motion.span initial={false} animate={{ rotate: open ? 180 : 0 }} transition={springSnappy} className="grid [&>svg]:size-4">{ic.expand}</motion.span>
        </span>
        <span className="font-semibold text-ink tabular">{total}</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          // One-off height fold of a single panel on phones (allowed exception); opacity only when still.
          <motion.div key="s" initial={still ? { opacity: 0 } : { height: 0, opacity: 0 }} animate={still ? { opacity: 1 } : { height: "auto", opacity: 1 }} exit={still ? { opacity: 0 } : { height: 0, opacity: 0 }} transition={{ height: { duration: 0.32, ease: easeOut }, opacity: { duration: 0.2 } }} className={cn("overflow-hidden")}>
            <div className="px-4 pb-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
