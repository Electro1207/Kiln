# Commerce

Selling things: galleries, quick view, the cart, checkout, reviews, filters, orders and invoices.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Product gallery

Large picture, thumbnails, a magnifier under the pointer, swipe on phones, arrow keys. A product's pictures: one large, thumbnails beneath. On a mouse, the large picture magnifies under the pointer; on touch, swipe between pictures; with a keyboard, the arrow keys. Pictures cross-fade; nothing slides across another.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Movement runs on Kiln's soft spring, using transform and opacity. Pointer and scroll movement goes through motion values, so following it causes no React render. Scrolling is the browser's own, and it stretches and springs back at the edge. Dragging past the end meets resistance, then springs back.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, high contrast
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ← → | Previous or next picture, from the large picture or a thumbnail |
| Tab | Move between the large picture and the thumbnails |

### `ProductGallery`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `images` (required) | `ProductImage[]` |  | The pictures, in order. |
| `value` | `number` |  | Controlled index; leave out to let the gallery keep its own. |
| `defaultValue` | `number` | `0` | Where an uncontrolled gallery starts. Default 0. |
| `onChange` | `(i: number) => void` |  | Called with the new index, controlled or not. |
| `zoom` | `number` | `2.2` | Magnification under the pointer. 1 turns it off. |
| `ratio` | `number` | `1` | Width / height of the main picture. |

Source: [`src/kiln/components/commerce/ProductGallery.tsx`](../../src/kiln/components/commerce/ProductGallery.tsx)

## Quick view

A product in a dialog: gallery, colour, size with sold-out sizes struck, quantity and add to cart. A product in a dialog: gallery, colour, size, quantity and add to cart. The button confirms in place, then returns to normal.

**How it works.** Changes are spoken to screen readers through a live region. Dates and numbers are formatted by the browser's `Intl`.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: extended time, calm, reduced motion
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Esc | Close |
| Tab | Move through colour, size, quantity and the add button |

### `ProductQuickView`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `product` (required) | `QuickViewProduct` |  | The product to show, with its pictures, colours and sizes. |
| `open` (required) | `boolean` |  | Whether it is open. |
| `onOpenChange` (required) | `(v: boolean) => void` |  | Called when it opens or closes. |
| `onAdd` (required) | `(item: AddToCart) => Promise<void> \| void` |  | Resolve when the item is in the cart. |

Source: [`src/kiln/components/commerce/ProductQuickView.tsx`](../../src/kiln/components/commerce/ProductQuickView.tsx)

## Cart drawer

Line items, steppers, rows that fold away, a free-shipping bar and totals that add up.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Parts that stop against an edge move on a spring with no overshoot. Changes are spoken to screen readers through a live region.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Esc | Close |
| Tab | Move through lines, quantity buttons and Remove |

### `CartDrawer`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `open` (required) | `boolean` |  | Whether it is open. |
| `onOpenChange` (required) | `(v: boolean) => void` |  | Called when it opens or closes. |
| `lines` | `CartLine[]` |  | Controlled cart lines. Leave out to let the drawer keep its own (the drawer stays controlled through `open`). |
| `defaultLines` | `CartLine[]` |  | Where uncontrolled lines start. Default empty. |
| `onChange` | `(lines: CartLine[]) => void` |  | Called with the new lines after a quantity change or a removal, controlled or not. |
| `pricing` (required) | `TotalsOptions` |  | Tax, shipping and discount used for the totals. |
| `currency` | `string` | `"USD"` | ISO 4217 code, e.g. `"EUR"`. |
| `onCheckout` (required) | `() => void` |  | Called when the checkout button is pressed. |
| `onContinue` | `() => void` |  | "Continue shopping" in the empty state. Defaults to closing. |
| `title` | `string` | `"Your cart"` | Its heading. |

Source: [`src/kiln/components/commerce/CartDrawer.tsx`](../../src/kiln/components/commerce/CartDrawer.tsx)

## Checkout

Contact, address, delivery and a demo payment step beside a summary that stays in view.

**How it works.** Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter | Apply a promo code, or place the order |

### `CheckoutForm`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `lines` (required) | `CartLine[]` |  | What is being bought. |
| `delivery` (required) | `DeliveryOption[]` |  | The delivery choices, with prices. |
| `countries` (required) | `SelectOption[]` |  | The countries you ship to. |
| `taxRate` (required) | `number` |  | Tax as a fraction, e.g. `0.2` for 20%. |
| `currency` | `string` | `"USD"` | ISO 4217 code, e.g. `"EUR"`. |
| `checkPromo` (required) | `(code: string) => Promo \| null` |  | Return the promo for a code, or null if it isn't valid. |
| `onPlaceOrder` (required) | `(details: CheckoutDetails) => Promise<void>` |  | Called with everything entered. Return a promise and the button waits for it. |
| `paymentSlot` | `ReactNode` |  | Your payment provider's fields. Without it, a clearly marked demo card shows. |

Source: [`src/kiln/components/commerce/CheckoutForm.tsx`](../../src/kiln/components/commerce/CheckoutForm.tsx)

## Reviews

Average, a distribution that grows in, sorting and helpful votes. Read-only stars that can show a fraction (4.3 fills 4 and a third).

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Parts that stop against an edge move on a spring with no overshoot. Dates and numbers are formatted by the browser's `Intl`. It waits until it is on screen before it starts.

**Supports**

- Any size in pixels
- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Any `locale` for dates and numbers
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion, high contrast
- Light and dark, and every colorway

### `Stars`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` (required) | `number` |  | The value. Pass it to control the component. |
| `size` | `number` | `16` | How big it is. |
| `label` | `string` |  | Visible label, and its name for screen readers. |

### `ReviewsSummary`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `reviews` (required) | `Review[]` |  | The reviews; the average and the bars are worked out from them. |
| `sort` | `"helpful" \| "newest"` |  | Controlled order. Leave out to let the list keep its own. |
| `defaultSort` | `"helpful" \| "newest"` | `"helpful"` | Where the uncontrolled order starts. Default `"helpful"`. |
| `onSortChange` | `(sort: "helpful" \| "newest") => void` |  | Called with the new order, controlled or not. |
| `onWrite` (required) | `() => void` |  | Called when someone wants to write a review. Leave out to hide the button. |
| `locale` | `string` |  | BCP 47 locale for dates and numbers. Defaults to "en-US". |

Source: [`src/kiln/components/commerce/ReviewsSummary.tsx`](../../src/kiln/components/commerce/ReviewsSummary.tsx)

## Category filters

Facets with counts, a price range and colours; chips for what's on; a drawer on phones.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Parts that stop against an edge move on a spring with no overshoot. Changes are spoken to screen readers through a live region.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: high contrast, colour-safe, reduced motion
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Space | Tick a filter or a colour |
| ← → | Move a range handle |

### `CategoryFilters`

Faceted filters: a sidebar on wide screens, a drawer on phones, and the active filters as chips above the results.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `facets` (required) | `Facet[]` |  | The filters to offer, with their counts. |
| `value` | `FilterValue` |  | Active filters; leave out to let the component keep them. |
| `defaultValue` | `FilterValue` |  | Starting filters when uncontrolled. Defaults to none. |
| `onChange` | `(v: FilterValue) => void` |  | Called with the new value. |
| `resultCount` (required) | `number` |  | How many products match, shown on the phone drawer's button. |
| `children` (required) | `ReactNode` |  | The results grid. |

### `FilterPanel`

The facet groups themselves; used in the sidebar and in the phone drawer.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `facets` (required) | `Facet[]` |  | The filters to offer, with their counts. |
| `value` (required) | `FilterValue` |  | The value. Pass it to control the component. |
| `onChange` (required) | `(v: FilterValue) => void` |  | Called with the new value. |

Source: [`src/kiln/components/commerce/CategoryFilters.tsx`](../../src/kiln/components/commerce/CategoryFilters.tsx)

## Order history

Past orders with status, items, tracking that folds open and buy again.

**How it works.** Changes are spoken to screen readers through a live region. Dates and numbers are formatted by the browser's `Intl`.

**Supports**

- Every word can be changed or translated with `labels`
- Any `locale` for dates and numbers
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion, colour-safe, extended time
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Open or close tracking, or buy again |

### `OrderHistory`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `orders` (required) | `Order[]` |  | The orders, in the order to show them. |
| `onReorder` (required) | `(order: Order) => Promise<void> \| void` |  | Called when "buy again" is pressed. Return a promise and the button waits for it. |
| `currency` | `string` | `"USD"` | ISO 4217 code, e.g. `"EUR"`. |
| `locale` | `string` |  | BCP 47 locale for dates. Defaults to "en-US". |

Source: [`src/kiln/components/commerce/OrderHistory.tsx`](../../src/kiln/components/commerce/OrderHistory.tsx)

## Invoice

An invoice or receipt as a document, with totals computed from its lines. An invoice or receipt as a document. Totals are computed from the lines.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Changes are spoken to screen readers through a live region. Dates and numbers are formatted by the browser's `Intl`.

**Supports**

- Every word can be changed or translated with `labels`
- Any `locale` for dates and numbers
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion
- Light and dark, and every colorway

### `Invoice`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `number` (required) | `string` |  | The invoice number. |
| `issued` (required) | `string` |  | Date it was issued. |
| `due` (required) | `string` |  | Date it must be paid by. |
| `from` (required) | `InvoiceParty` |  | Who sends it. |
| `to` (required) | `InvoiceParty` |  | Who it is for. |
| `items` (required) | `InvoiceLine[]` |  | What to show, in order. |
| `taxRate` | `number` | `0` | Fraction, e.g. 0.0825. |
| `taxLabel` | `string` | `"Tax"` | Name of the tax line, e.g. `"VAT"`. |
| `currency` | `string` | `"USD"` | ISO 4217 code, e.g. `"EUR"`. |
| `locale` | `string` | `"en-US"` | Locale for dates and numbers. |
| `paid` | `boolean` |  | Marks it as paid, which makes it a receipt. |
| `notes` | `ReactNode` |  | Payment details, terms, a thank-you line. |
| `actions` | `ReactNode` |  | Buttons for the top bar (print, download, mark paid). |

Source: [`src/kiln/components/commerce/Invoice.tsx`](../../src/kiln/components/commerce/Invoice.tsx)

## Size picker

Product size tiles with sold-out sizes struck through; arrow keys skip them. A grid of sizes. Each tile owns its fill, which fades in when chosen; sold-out sizes are struck through and cannot be picked. Controlled with `value` + `onChange`, or uncontrolled with `defaultValue`.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Text and icons that follow its height (`scale`)
- A layout that follows its own box, not the window
- Accessibility: large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ← → ↑ ↓ | Move between sizes that are in stock and choose |
| Tab | Leave the group |

### `SizePicker`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `label` | `string` |  | Visible label, and its name for screen readers. |
| `sizes` (required) | `SizeOption[]` |  | The sizes, with the sold-out ones marked. |
| `value` | `string \| null` |  | Chosen size, or null for none; leave out to let the component keep it. |
| `defaultValue` | `string \| null` | `null` | Starting size when uncontrolled. |
| `onChange` | `(v: string) => void` |  | Called with the new value. |
| `guide` | `React.ReactNode` |  | Optional link or button beside the label, e.g. a size guide. |

Source: [`src/kiln/components/commerce/SizePicker.tsx`](../../src/kiln/components/commerce/SizePicker.tsx)

## Stars

Read-only stars that show a fraction, such as 4.3 of 5, in any size. Read-only stars that can show a fraction (4.3 fills 4 and a third).

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Parts that stop against an edge move on a spring with no overshoot. Dates and numbers are formatted by the browser's `Intl`. It waits until it is on screen before it starts.

**Supports**

- Any size in pixels
- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Any `locale` for dates and numbers
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: colour-safe, screen-reader hints
- Light and dark, and every colorway

### `Stars`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` (required) | `number` |  | The value. Pass it to control the component. |
| `size` | `number` | `16` | How big it is. |
| `label` | `string` |  | Visible label, and its name for screen readers. |

### `ReviewsSummary`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `reviews` (required) | `Review[]` |  | The reviews; the average and the bars are worked out from them. |
| `sort` | `"helpful" \| "newest"` |  | Controlled order. Leave out to let the list keep its own. |
| `defaultSort` | `"helpful" \| "newest"` | `"helpful"` | Where the uncontrolled order starts. Default `"helpful"`. |
| `onSortChange` | `(sort: "helpful" \| "newest") => void` |  | Called with the new order, controlled or not. |
| `onWrite` (required) | `() => void` |  | Called when someone wants to write a review. Leave out to hide the button. |
| `locale` | `string` |  | BCP 47 locale for dates and numbers. Defaults to "en-US". |

Source: [`src/kiln/components/commerce/ReviewsSummary.tsx`](../../src/kiln/components/commerce/ReviewsSummary.tsx)

## Coupon field

A promo code box that checks the code, then shows it as a removable chip or says why it failed. A promo code box: type a code, press Apply (or Enter), and it is checked by your `onApply`. A good code becomes a chip you can remove; a bad one says why, under the field.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Every native attribute of its element
- Text and icons that follow its height (`scale`)
- Accessibility: large targets, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter | Apply the code from inside the field |
| Tab | Move from the field to Apply, or to the remove button on an applied code |

### `CouponField`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `onApply` (required) | `(code: string) => Promise<CouponResult> \| CouponResult` |  | Checks a code. Resolve `{ ok: true }` to apply it; `{ ok: false, message }` shows the message as an error. |
| `value` | `string \| null` |  | The applied code, or `null`. Leave out to let the field keep its own. |
| `defaultValue` | `string \| null` | `null` | Where it starts when it keeps its own value. |
| `onChange` | `(code: string \| null) => void` |  | Called with the code when one is applied, and `null` when it is removed. |
| `hint` | `ReactNode` |  | Help text under the field while nothing is wrong. |
| `size` | `Size` | `"md"` | How big it is. |
| `disabled` | `boolean` |  | Dimmed, and can't be used. |

Source: [`src/kiln/components/commerce/CouponField.tsx`](../../src/kiln/components/commerce/CouponField.tsx)

## Shipment tracker

Ordered, shipped, out for delivery, delivered, with times; the line fills to the current step, vertical on phones. Where a parcel is: ordered, shipped, out for delivery, delivered, with the time of each. The line fills towards the current step with a spring, the current step is marked with `aria-current="step"`, and in a narrow space it runs top to bottom.

**How it works.** It is a real overlay: focus is kept inside and given back on close, the page behind stops scrolling, and Escape closes the top layer only. Parts that stop against an edge move on a spring with no overshoot. Dates and numbers are formatted by the browser's `Intl`.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, screen-reader hints
- Light and dark, and every colorway

### `ShipmentTracker`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `steps` | `ShipmentStep[]` | `shipmentSteps` | The steps, in order. Default `shipmentSteps` (ordered, shipped, out for delivery, delivered). |
| `current` (required) | `string \| number` |  | The step the parcel has reached: its id or its index. Everything before it is done. |
| `orientation` | `"auto" \| "horizontal" \| "vertical"` | `"auto"` | "auto" runs across on wide screens and down on phones. Default auto. |

Source: [`src/kiln/components/commerce/ShipmentTracker.tsx`](../../src/kiln/components/commerce/ShipmentTracker.tsx)
