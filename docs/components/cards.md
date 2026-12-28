# Cards

Containers for one thing each: plain, pictured, selectable, expanding, tilting, floating and priced.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Card

The plain surface, with a header, an action and its content.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity.

**Supports**

- Your own icons with `icons`
- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: high contrast
- Light and dark, and every colorway

### `Card`

A bordered surface. Padded by default; pass `padded={false}` to opt out. Extra props and `ref` go to the root.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `padded` | `boolean` | `true` | Adds the usual inner space. Turn it off for edge-to-edge content. |

### `CardHeader`

A title row for a Card, with an optional description and action on the right.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `action` | `ReactNode` |  | The one thing to do next. |

### `MediaCard`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `image` (required) | `string` |  | The picture. |
| `alt` (required) | `string` |  | What the picture shows. |
| `title` (required) | `ReactNode` |  | Its heading. |
| `meta` | `ReactNode` |  | Small details beside or under the title. |
| `children` | `ReactNode` |  | What goes inside. |
| `href` | `string` |  | Where it goes. |
| `onClick` | `() => void` |  | Makes the whole card a button, e.g. to open a detail dialog. |

### `InteractiveCard`

A card that is a button: hover lift, press, and a `selected` state for choosing between options.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `leading` | `ReactNode` |  | Goes before the content. |
| `selected` | `boolean` |  | Marks the card as chosen, with a ring. |

Source: [`src/kiln/components/cards/Card.tsx`](../../src/kiln/components/cards/Card.tsx)

## Media card

A picture over its title; the picture pushes in slowly on hover.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity.

**Supports**

- Your own icons with `icons`
- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, no flashing
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Open the card when it is a link or button |

### `Card`

A bordered surface. Padded by default; pass `padded={false}` to opt out. Extra props and `ref` go to the root.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `padded` | `boolean` | `true` | Adds the usual inner space. Turn it off for edge-to-edge content. |

### `CardHeader`

A title row for a Card, with an optional description and action on the right.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `action` | `ReactNode` |  | The one thing to do next. |

### `MediaCard`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `image` (required) | `string` |  | The picture. |
| `alt` (required) | `string` |  | What the picture shows. |
| `title` (required) | `ReactNode` |  | Its heading. |
| `meta` | `ReactNode` |  | Small details beside or under the title. |
| `children` | `ReactNode` |  | What goes inside. |
| `href` | `string` |  | Where it goes. |
| `onClick` | `() => void` |  | Makes the whole card a button, e.g. to open a detail dialog. |

### `InteractiveCard`

A card that is a button: hover lift, press, and a `selected` state for choosing between options.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `leading` | `ReactNode` |  | Goes before the content. |
| `selected` | `boolean` |  | Marks the card as chosen, with a ring. |

Source: [`src/kiln/components/cards/Card.tsx`](../../src/kiln/components/cards/Card.tsx)

## Choice card

A whole card that is one control, for picking between a few options.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity.

**Supports**

- Your own icons with `icons`
- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, no flashing, high contrast, colour-safe
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Choose or unchoose the card |

### `Card`

A bordered surface. Padded by default; pass `padded={false}` to opt out. Extra props and `ref` go to the root.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `padded` | `boolean` | `true` | Adds the usual inner space. Turn it off for edge-to-edge content. |

### `CardHeader`

A title row for a Card, with an optional description and action on the right.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `action` | `ReactNode` |  | The one thing to do next. |

### `MediaCard`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `image` (required) | `string` |  | The picture. |
| `alt` (required) | `string` |  | What the picture shows. |
| `title` (required) | `ReactNode` |  | Its heading. |
| `meta` | `ReactNode` |  | Small details beside or under the title. |
| `children` | `ReactNode` |  | What goes inside. |
| `href` | `string` |  | Where it goes. |
| `onClick` | `() => void` |  | Makes the whole card a button, e.g. to open a detail dialog. |

### `InteractiveCard`

A card that is a button: hover lift, press, and a `selected` state for choosing between options.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `leading` | `ReactNode` |  | Goes before the content. |
| `selected` | `boolean` |  | Marks the card as chosen, with a ring. |

Source: [`src/kiln/components/cards/Card.tsx`](../../src/kiln/components/cards/Card.tsx)

## Stat card

Figures and a small chart on cards, as on an overview screen.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity.

**Supports**

- Your own icons with `icons`
- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, no flashing, colour-safe, screen-reader hints
- Light and dark, and every colorway

### `Card`

A bordered surface. Padded by default; pass `padded={false}` to opt out. Extra props and `ref` go to the root.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `padded` | `boolean` | `true` | Adds the usual inner space. Turn it off for edge-to-edge content. |

### `CardHeader`

A title row for a Card, with an optional description and action on the right.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `action` | `ReactNode` |  | The one thing to do next. |

### `MediaCard`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `image` (required) | `string` |  | The picture. |
| `alt` (required) | `string` |  | What the picture shows. |
| `title` (required) | `ReactNode` |  | Its heading. |
| `meta` | `ReactNode` |  | Small details beside or under the title. |
| `children` | `ReactNode` |  | What goes inside. |
| `href` | `string` |  | Where it goes. |
| `onClick` | `() => void` |  | Makes the whole card a button, e.g. to open a detail dialog. |

### `InteractiveCard`

A card that is a button: hover lift, press, and a `selected` state for choosing between options.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `leading` | `ReactNode` |  | Goes before the content. |
| `selected` | `boolean` |  | Marks the card as chosen, with a ring. |

Source: [`src/kiln/components/cards/Card.tsx`](../../src/kiln/components/cards/Card.tsx)

## Expanding card

A card that grows into its own detail view; press Esc or the cross to send it back. Cards that grow into a full detail view. The picture, title and frame are shared elements, so the card itself becomes the dialog.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Movement runs on Kiln's soft spring, using transform and opacity. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Open the card |
| Esc | Close it and return focus to the card |

### `ExpandableCards`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `ExpandableItem[]` |  | What to show, in order. |
| `value` | `string \| null` |  | Controlled id of the open card, or `null` for none. Leave out to let the cards keep their own. |
| `defaultValue` | `string \| null` | `null` | Which card starts open when uncontrolled. Default none. |
| `onChange` | `(id: string \| null) => void` |  | Called with the id of the card that opens, or `null` when it closes, controlled or not. |

Source: [`src/kiln/components/cards/ExpandableCard.tsx`](../../src/kiln/components/cards/ExpandableCard.tsx)

## Tilt card

A card that leans towards the pointer in 3D, with layers floating above its surface.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion
- Light and dark, and every colorway

### `TiltCard`

A card that leans towards the pointer in 3D and settles flat when it leaves. Wrap inner pieces in TiltLayer to float them above the surface.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `max` | `number` | `8` | Maximum tilt in degrees. |
| `cardClassName` | `string` |  | Classes for the card surface itself. |

### `TiltLayer`

A piece of the card lifted towards the viewer by `depth` px.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `depth` | `number` | `24` | How far the layer floats above the card, in pixels. |
| `children` (required) | `ReactNode` |  | What goes inside. |

Source: [`src/kiln/components/cards/TiltCard.tsx`](../../src/kiln/components/cards/TiltCard.tsx)

## Floating card

A card that hangs in the air: it bobs at rest, leans towards the pointer and can drift against the page. Anything inside stays interactive. A card that hangs in the air: it bobs slowly at rest, leans a little towards the pointer with a soft light following it, and can drift against the page as it scrolls by. Each motion is its own layer, so they add up without fighting, and all of them are transforms. The bob runs on the compositor and stops while the card is off screen; with reduced motion the card simply sits still. Anything inside stays fully interactive, a video player included.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Its loop runs on the compositor and stops while it is off screen. Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, calm
- Light and dark, and every colorway

### `FloatingCard`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `float` | `number` | `10` | How far it bobs up and down at rest, in px. 0 keeps it still. Default 10. |
| `period` | `number` | `6` | Seconds for one bob, up and back. Default 6. |
| `tilt` | `number` | `5` | Most it leans towards the pointer, in degrees. 0 turns the lean off. Default 5. |
| `drift` | `number` | `0` | How far it drifts against the page while it crosses the screen, in px. Default 0. |
| `container` | `RefObject<HTMLElement \| null>` |  | The scrolling element for `drift`, when it isn't the page. |
| `cardClassName` | `string` |  | Classes for the card surface itself. |

Source: [`src/kiln/components/cards/FloatingCard.tsx`](../../src/kiln/components/cards/FloatingCard.tsx)

## Pricing

Plans with a billing switch; the prices roll to their new figures.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Any `locale` for dates and numbers
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: high contrast, calm, reduced motion
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ← → | Switch between monthly and yearly |
| Tab | Move to the plan buttons |

### `BillingToggle`

Monthly / yearly switch with a sliding thumb.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `"monthly" \| "yearly"` |  | Controlled billing period. Leave out to let the toggle keep its own. |
| `defaultValue` | `"monthly" \| "yearly"` | `"monthly"` | Where an uncontrolled toggle starts. Default `"monthly"`. |
| `onChange` | `(b: Billing) => void` |  | Called with the new period, controlled or not. |
| `saving` | `string` |  | What paying yearly saves, e.g. `"Save 20%"`. |

### `PricingCard`

One plan in a pricing table: name, price, features and a call to action. `featured` raises it.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `name` (required) | `string` |  | Its name. |
| `description` (required) | `string` |  | A line under the title. |
| `price` (required) | `Record<Billing, number>` |  | Price per month for each billing period. |
| `billing` (required) | `"monthly" \| "yearly"` |  | Which price to show; the figure rolls when it changes. |
| `currency` | `string` | `"EUR"` | ISO 4217 code, e.g. `"EUR"`. |
| `features` (required) | `string[]` |  | What the plan includes, one line each. |
| `cta` (required) | `string` |  | Text of the button. |
| `featured` | `boolean` |  | Marks the plan you recommend. |
| `onSelect` | `() => void` |  | Called with what was picked. |
| `locale` | `string` |  | Locale for the price format. Defaults to NumberTicker's. |

Source: [`src/kiln/components/cards/PricingCard.tsx`](../../src/kiln/components/cards/PricingCard.tsx)
