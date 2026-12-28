# Status & loading

Badges, progress, spinners, skeletons and empty states: what is going on, and what to do when nothing is.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Badge and status dot

Short statuses and counts, and a presence dot that breathes when something is live. A short status or count.

**How it works.** It is one `<span>` coloured by tokens, so it costs nothing to use hundreds of them.

**Supports**

- Three sizes: sm, md and lg
- Every native attribute of its element
- Text and icons that follow its height (`scale`)
- Accessibility: colour-safe
- Light and dark, and every colorway

### `Badge`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `tone` | `"neutral" \| "accent" \| "positive" \| "negative" \| "warning" \| "info"` | `"neutral"` | Which meaning its colour carries. |
| `variant` | `"soft" \| "solid"` | `"soft"` | "soft" is a tinted fill; "solid" is a full fill for counts and rare emphasis. |
| `dot` | `boolean` |  | A leading dot in the tone's colour. |
| `size` | `Size` | `"md"` | How big it is. |
| `children` (required) | `ReactNode` |  | What goes inside. |

Source: [`src/kiln/components/status/Badge.tsx`](../../src/kiln/components/status/Badge.tsx)

## Progress bar

Fills on a spring when the amount is known; runs a band when it isn’t. A horizontal progress bar. Fills with a spring; without a value it runs a band back and forth.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Its loop runs on the compositor and stops while it is off screen.

**Supports**

- Three sizes: sm, md and lg
- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, colour-safe
- Light and dark, and every colorway

### `Progress`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `number` |  | 0..max. Leave undefined for an indeterminate bar. |
| `max` | `number` | `100` | Highest value. |
| `label` | `ReactNode` |  | Visible label, and its name for screen readers. |
| `valueText` | `ReactNode` |  | Text at the right of the label row, e.g. "64%" or "3 of 8 files". |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Bar thickness: sm 4px, md 8px, lg 12px. |
| `tone` | `"accent" \| "positive" \| "negative"` | `"accent"` | Which meaning its colour carries. |

Source: [`src/kiln/components/status/Progress.tsx`](../../src/kiln/components/status/Progress.tsx)

## Progress ring

A circular gauge whose arc and number move on the same spring. A circular progress indicator. The arc and the number move together on one spring.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Any size in pixels
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, calm
- Light and dark, and every colorway

### `ProgressRing`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` (required) | `number` |  | 0..100 |
| `size` | `number` | `88` | How big it is. |
| `stroke` | `number` | `7` | Width of the ring, in pixels. |
| `showValue` | `boolean` | `true` | Shows the number in the middle. Pass children to show something else. |
| `children` | `ReactNode` |  | What goes inside. |
| `label` | `string` |  | Visible label, and its name for screen readers. |
| `tone` | `"accent" \| "positive" \| "negative" \| "warning"` | `"accent"` | Which meaning its colour carries. |

Source: [`src/kiln/components/status/ProgressRing.tsx`](../../src/kiln/components/status/ProgressRing.tsx)

## Meter

How much of a limit is used, split by kind, turning amber then red as it fills. How much of a limit is used: storage, seats, a monthly quota. Turns amber, then red, as it fills.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: colour-safe, reduced motion, screen-reader hints
- Light and dark, and every colorway

### `Meter`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `label` (required) | `string` |  | Visible label, and its name for screen readers. |
| `value` | `number` | `0` | Used amount, in `unit`. Ignored when segments are given. |
| `max` (required) | `number` |  | Highest value. |
| `unit` | `string` | `""` | Written after the number. |
| `segments` | `MeterSegment[]` |  | Split the used part into kinds (photos, documents, mail…). |
| `warnAt` | `number` | `0.8` | Fraction at which the bar turns to warning (default 0.8) and to full (0.95). |
| `fullAt` | `number` | `0.95` | Share of the limit at which it counts as full. |
| `decimals` | `number` | `1` | Decimal places for the figures. |

Source: [`src/kiln/components/status/Meter.tsx`](../../src/kiln/components/status/Meter.tsx)

## Spinner

Four ways to say “working”, all following the text colour. Shows that something is working. Colour follows the text colour. Every kind is a compositor loop (transform and opacity only) that pauses off-screen.

**How it works.** Its loop runs on the compositor and stops while it is off screen. Changes are spoken to screen readers through a live region.

**Supports**

- Any size in pixels
- Every word can be changed or translated with `labels`
- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion
- Light and dark, and every colorway

### `Spinner`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `kind` | `"ring" \| "dots" \| "bars" \| "pulse"` | `"ring"` | ring: a turning arc · dots: three breathing dots · bars: an iOS-style petal wheel · pulse: a soft expanding disc |
| `size` | `number` | `20` | Width and height in pixels. Defaults to 20. |
| `label` | `string` |  | Accessible name. Defaults to "Loading". |

Source: [`src/kiln/components/status/Spinner.tsx`](../../src/kiln/components/status/Spinner.tsx)

## Skeleton

Placeholders that hold the shape of content still loading, then cross-fade to it.

**How it works.** Its loop runs on the compositor and stops while it is off screen.

**Supports**

- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion
- Light and dark, and every colorway

### `Skeleton`

A placeholder that holds the shape of content still loading. For real loading only: never show it for content you already have (static, cached, or prefetched on hover with `prefetchProps`). It breathes gently (opacity only), so it costs nothing to paint and never stutters.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `shape` | `"block" \| "text" \| "circle"` | `"block"` | "text" is a 12px line; "circle" is round; "block" takes its size from className. |
| `delay` | `number` | `150` | How long it stays unseen (its space is kept), in ms, so content that arrives quickly never flashes a placeholder. Default 150. |

### `SkeletonText`

A paragraph of skeleton lines; the last is shorter, like real text.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `lines` | `number` | `3` | How many lines to hold space for. |

Source: [`src/kiln/components/status/Skeleton.tsx`](../../src/kiln/components/status/Skeleton.tsx)

## Multi-step loader

A checklist that completes itself, with a line filling down as it goes. A checklist that completes itself: each step's mark turns from waiting to working to done, and a line fills down the list as it goes. Marks fade between states in one cell; only the line moves.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Icons that change share one cell and cross-fade through a small blur.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, extended time
- Light and dark, and every colorway

### `MultiStepLoader`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `steps` (required) | `string[]` |  | What each step says, in order. |
| `current` (required) | `number` |  | Index of the step in progress; steps before it are done. steps.length means all done. |

Source: [`src/kiln/components/status/MultiStepLoader.tsx`](../../src/kiln/components/status/MultiStepLoader.tsx)

## Countdown

Time left to a date in a grid; digits cross-fade in place, and screen readers hear one label. Time left until a date, as days, hours, minutes and seconds in a grid. Digits cross-fade in place with tabular figures, so nothing shifts. Screen readers get one label, refreshed once a minute.

**How it works.** Changes are spoken to screen readers through a live region.

**Supports**

- Three sizes: sm, md and lg
- Every word can be changed or translated with `labels`
- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, screen-reader hints
- Light and dark, and every colorway

### `Countdown`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `target` (required) | `Date \| number \| string` |  | The moment it counts down to: a Date, a timestamp in ms, or anything `new Date()` reads. |
| `units` | `CountdownUnit[]` | `ALL` | Which units to show, largest first. Default all four. Seconds are left out under `calm`. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Digit and cell size. Default md. |
| `onComplete` | `() => void` |  | Called once when the target is reached. |

Source: [`src/kiln/components/status/Countdown.tsx`](../../src/kiln/components/status/Countdown.tsx)

## Empty state

What a page shows when it has nothing yet, and the one thing to do next. What a list, search or page shows when it has nothing yet: what happened and the one thing to do next.

**How it works.** Its loop runs on the compositor and stops while it is off screen.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion
- Light and dark, and every colorway

### `EmptyState`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `art` | `ReactNode` |  | A picture or icon. Defaults to a drawn empty shelf. |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `action` | `ReactNode` |  | One or two buttons. |

Source: [`src/kiln/components/status/EmptyState.tsx`](../../src/kiln/components/status/EmptyState.tsx)
