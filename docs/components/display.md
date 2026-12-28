# Data display

Showing facts at a glance: avatars, tags, keys, stats, lists, timelines and code.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Avatar

A person as a picture or initials, each with a colour of their own, alone or in a group.

**How it works.** Parts that stop against an edge move on a spring with no overshoot.

**Supports**

- Any size in pixels
- Every word can be changed or translated with `labels`
- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: high contrast, colour-safe, reduced motion, calm
- Light and dark, and every colorway

### `Avatar`

A person's photo, or their initials on a colour of their own.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `name` (required) | `string` |  | Used for the initials, the colour and the accessible name. |
| `src` | `string` |  | Photo; the initials show until it loads, and stay if it fails. |
| `size` | `AvatarSize \| number` | `"md"` | `sm` 28px, `md` 36px, `lg` 48px, or any number of pixels. |
| `status` | `"online" \| "away" \| "busy" \| "offline"` |  | Presence dot in the corner. |

### `AvatarGroup`

Overlapping avatars that fan out on hover or focus. The hover zone is the fanned-out width, reserved up front, so spreading never moves an avatar out from under the pointer.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `people` (required) | `{ name: string; src?: string }[]` |  | The people to show. |
| `max` | `number` | `5` | Highest value. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | How big it is. |
| `extra` | `ReactNode` |  | Shown after the last picture, such as an "add" button. |

Source: [`src/kiln/components/data-display/Avatar.tsx`](../../src/kiln/components/data-display/Avatar.tsx)

## Tag

Labels in six tones, removable; in a TagGroup they make room for each other smoothly.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity.

**Supports**

- Three sizes: sm, md and lg
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Every native attribute of its element
- Text and icons that follow its height (`scale`)
- Accessibility: large targets
- Light and dark, and every colorway

### `Tag`

A tag or chip. Put a list of them in <TagGroup> for smooth add and remove.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `tone` | `"neutral" \| "accent" \| "positive" \| "negative" \| "warning" \| "info"` | `"neutral"` | Which meaning its colour carries. |
| `size` | `Size` | `"md"` | Height and text size. Defaults to md. |
| `leading` | `ReactNode` |  | Goes before the content. |
| `onRemove` | `() => void` |  | Shows a remove button. |

### `TagGroup`

A wrapping row of tags (or any keyed elements) that make room for each other smoothly. Removed items fade where they were; the rest glide to their new places with a FLIP on the compositor, so nothing is measured per frame.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `label` | `string` |  | Visible label, and its name for screen readers. |

Source: [`src/kiln/components/data-display/Tag.tsx`](../../src/kiln/components/data-display/Tag.tsx)

## Keyboard key

A key cap that presses down when the real key does. A keyboard key. With `listen`, it presses down when you press the real key. Other props go to the `<kbd>`.

**How it works.** It listens for the real key, and presses down with it.

**Supports**

- Three sizes: sm, md and lg
- Every native attribute of its element
- Text and icons that follow its height (`scale`)
- Accessibility: calm, reduced motion, no flashing, high contrast
- Light and dark, and every colorway

### `Kbd`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `listen` | `string` |  | A KeyboardEvent.key to listen for; the key dips while it is held. |
| `size` | `Size` | `"md"` | Height and text size. Defaults to md. |

Source: [`src/kiln/components/data-display/Kbd.tsx`](../../src/kiln/components/data-display/Kbd.tsx)

## Stat

A key figure that counts up once it comes into view, with its change against the last period. A figure that counts up once when it scrolls into view.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render. Dates and numbers are formatted by the browser's `Intl`. It waits until it is on screen before it starts.

**Supports**

- Any `locale` for dates and numbers
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, no flashing
- Light and dark, and every colorway

### `Stat`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `label` (required) | `string` |  | Visible label, and its name for screen readers. |
| `value` (required) | `number` |  | The value. Pass it to control the component. |
| `format` | `Intl.NumberFormatOptions` |  | Turns a number into the text shown. |
| `delta` | `number` |  | Change against the previous period, as a fraction (0.12 = +12%). |
| `invert` | `boolean` |  | Set when a rise is bad news (latency, churn) so the colour reads right. |
| `note` | `string` |  | Small text beside the change, e.g. "since last week". |
| `locale` | `string` | `"en-GB"` | Locale for dates and numbers. |

Source: [`src/kiln/components/data-display/Stat.tsx`](../../src/kiln/components/data-display/Stat.tsx)

## Number ticker

Digits that roll to their new value, like a departure board. A number whose digits roll to their new value, like a departure board.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Dates and numbers are formatted by the browser's `Intl`.

**Supports**

- Any `locale` for dates and numbers
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, no flashing
- Light and dark, and every colorway

### `NumberTicker`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` (required) | `number` |  | The value. Pass it to control the component. |
| `format` | `Intl.NumberFormatOptions` |  | Intl options, e.g. { style: "currency", currency: "EUR" }. |
| `locale` | `string` | `"en-GB"` | Locale for dates and numbers. |

Source: [`src/kiln/components/data-display/NumberTicker.tsx`](../../src/kiln/components/data-display/NumberTicker.tsx)

## Description list

The details of one thing as terms and values; values people paste elsewhere can be copied. Key and value pairs for the detail of one thing. Two columns from 640px, stacked on phones. Values that people paste elsewhere carry a copy button that keeps its place, so rows never shift.

**How it works.** It is a real `<dl>`, so terms and values stay paired for screen readers.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: high contrast
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Reach each copy button |

### `DescriptionList`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `DescriptionItem[]` |  | What to show, in order. |
| `title` | `string` |  | Its heading. |

Source: [`src/kiln/components/data-display/DescriptionList.tsx`](../../src/kiln/components/data-display/DescriptionList.tsx)

## List

Rows with a leading picture and trailing detail; swipe left for actions.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render. Dragging past the end meets resistance, then springs back.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Focus a row; its actions open and become reachable with Tab |
| Enter or Space | Open the row or run an action |

### `List`

A vertical list of ListItem rows.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `label` | `string` |  | Visible label, and its name for screen readers. |

### `ListItem`

A list row with a title, description, leading and trailing content, and actions.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `leading` | `ReactNode` |  | Goes before the content. |
| `trailing` | `ReactNode` |  | Goes after the content. |
| `actions` | `ListAction[]` |  | Revealed by swiping left on touch, or by focusing the row (Tab), then Tab again into the actions. Wrap items in &lt;AnimatePresence initial={false}> to animate removal. |
| `onClick` | `() => void` |  | Called when it is pressed. |

Source: [`src/kiln/components/data-display/List.tsx`](../../src/kiln/components/data-display/List.tsx)

## Timeline

An activity feed whose entries rise in one after another. An activity feed. Entries rise in one after another when it scrolls into view; `calm`, `reduceMotion` and `noFlashing` show them at once.

**How it works.** It waits until it is on screen before it starts.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, no flashing, high contrast
- Light and dark, and every colorway

### `Timeline`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `TimelineItem[]` |  | What to show, in order. |

Source: [`src/kiln/components/data-display/Timeline.tsx`](../../src/kiln/components/data-display/Timeline.tsx)

## Activity strip

Half a year of daily counts at a glance; the readout follows the pointer without flicker. A half-year-at-a-glance strip, one square per day, weeks in columns. The hovered day is computed from the pointer over the whole grid, gaps included, and kept until the pointer leaves the grid: no flicker between cells. Performance: the 180-odd cells render once (memoised) and never re-render on hover; the ring is positioned through motion values and only the readout re-renders. The entrance runs on the compositor (Web Animations), not React.

**How it works.** Pointer and scroll movement goes through motion values, so following it causes no React render. Scrolling is the browser's own, and it stretches and springs back at the edge. Changes are spoken to screen readers through a live region. Dates and numbers are formatted by the browser's `Intl`. It waits until it is on screen before it starts.

**Supports**

- Every word can be changed or translated with `labels`
- Any `locale` for dates and numbers
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, no flashing, high contrast
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Enter or leave the grid (one stop) |
| ← → | Move a week back or forward |
| ↑ ↓ | Move a day up or down |

### `HeatStrip`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `days` (required) | `{ date: string; count: number }[]` |  | One count per day, oldest first. Its length should be a multiple of 7. |
| `unit` (required) | `string` |  | What a count is, for the readout: "deploys", "sightings". |
| `locale` | `string` |  | BCP 47 locale for dates. Defaults to "en-GB". |

Source: [`src/kiln/components/data-display/HeatStrip.tsx`](../../src/kiln/components/data-display/HeatStrip.tsx)

## Code block

Highlighted code with line numbers and a copy button. A code listing with a filename bar, line numbers and a copy button.

**How it works.** Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: high contrast, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Focus the code to scroll it sideways; reach the copy button |

### `CodeBlock`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `code` (required) | `string` |  | The source code to show. |
| `filename` | `string` |  | Name shown above the code. |
| `language` | `string` |  | Language to highlight as. |
| `showLineNumbers` | `boolean` | `true` | Numbers the lines. |

Source: [`src/kiln/components/data-display/CodeBlock.tsx`](../../src/kiln/components/data-display/CodeBlock.tsx)
