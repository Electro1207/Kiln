# Wayfinding

Finding your place inside a page or a flow: tabs, accordions, breadcrumbs, pages and steps.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Tabs

A line or a fill fades onto the chosen tab; panels slide in from the side you moved towards. Tabs with their panels. The panel area's height follows its content smoothly.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Three sizes: sm, md and lg
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, calm, high contrast, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ← → | Move to the previous or next tab and show its panel |
| Home or End | First or last tab |
| Tab | From the tab list into the panel |

### `Tabs`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `TabItem[]` |  | What to show, in order. |
| `value` | `string` |  | Controlled tab id. Leave out (and optionally pass `defaultValue`) to let the tabs keep their own. |
| `defaultValue` | `string` |  | Where it starts when it keeps its own value. |
| `onChange` | `(id: string) => void` |  | Called with the new value. |
| `variant` | `"underline" \| "pill"` | `"underline"` | underline: a line glides under the active tab. pill: a filled shape glides behind it. |
| `label` | `string` |  | Accessible name for the tab list. |
| `size` | `Size` | `"md"` | How big it is. |
| `listClassName` | `string` |  | The tab list row only. |

Source: [`src/kiln/components/wayfinding/Tabs.tsx`](../../src/kiln/components/wayfinding/Tabs.tsx)

## Accordion

Questions that open to their answers with a smooth change of height. Rows that open to show more. Uncontrolled by default; pass `value` and `onChange` to control which are open.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Movement runs on Kiln's soft spring, using transform and opacity.

**Supports**

- Controlled and uncontrolled use
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, calm, high contrast, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Open or close the section |
| ↑ ↓ | Move between section headings |
| Home or End | First or last heading |

### `Accordion`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `AccordionItem[]` |  | What to show, in order. |
| `type` | `"single" \| "multiple"` | `"single"` | single: opening one closes the others. |
| `defaultOpen` | `string[]` | `[]` | Ids open at first, when uncontrolled. |
| `value` | `string[]` |  | Controlled list of open ids. |
| `onChange` | `(open: string[]) => void` |  | Called with the new value. |
| `variant` | `"lines" \| "cards"` | `"lines"` | lines: rows split by a rule. cards: each row its own tinted panel. |

Source: [`src/kiln/components/wayfinding/Accordion.tsx`](../../src/kiln/components/wayfinding/Accordion.tsx)

## Breadcrumbs

Where you are. When space runs out, the middle levels fold into a menu. A trail of links. When the trail is wider than its box, the middle folds into a menu.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- Accessibility: high contrast, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move through the levels |
| Enter | Open a level, or the menu of folded levels |
| ↑ ↓ Esc | Move in and close the folded-levels menu |

### `Breadcrumbs`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `Crumb[]` |  | What to show, in order. |

Source: [`src/kiln/components/wayfinding/Breadcrumbs.tsx`](../../src/kiln/components/wayfinding/Breadcrumbs.tsx)

## Pagination

Pages with gaps; the current page’s fill fades in place, and on a phone it becomes “6 of 24”. Page numbers with previous/next. Collapses to "page x of y" on phones.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Movement runs on Kiln's soft spring, using transform and opacity. Changes are spoken to screen readers through a live region.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- Accessibility: high contrast, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move through the pages |
| Enter or Space | Go to the page, or to the previous or next one |

### `Pagination`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `page` | `number` |  | Controlled page (1-based). Leave out and use `defaultPage` to let it keep its own. |
| `defaultPage` | `number` | `1` | The page it starts on. |
| `pageCount` (required) | `number` |  | How many pages there are. |
| `onChange` | `(page: number) => void` |  | Called with the new value. |
| `siblings` | `number` | `1` | Pages shown on each side of the current one. |

Source: [`src/kiln/components/wayfinding/Pagination.tsx`](../../src/kiln/components/wayfinding/Pagination.tsx)

## Stepper

Progress through a flow; the line fills as each step is finished. A progress indicator for multi-step flows, horizontal or vertical. Pass `onStepClick` to let people go back.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, high contrast
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Reach finished steps when going back is allowed |
| Enter or Space | Go back to a finished step |

### `Stepper`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `steps` (required) | `Step[]` |  | The steps, in order. |
| `current` (required) | `number` |  | Index of the step in progress. steps.length means all done. |
| `onStepClick` | `(index: number) => void` |  | Lets people go back to a finished step. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Which way it runs. |

Source: [`src/kiln/components/wayfinding/Stepper.tsx`](../../src/kiln/components/wayfinding/Stepper.tsx)

## Back to top

Appears once you have scrolled; its ring fills with your progress down the page. A round button that appears once you have scrolled; its ring fills with how far down you are.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, calm, high contrast, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Scroll to the top |

### `BackToTop`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `container` | `RefObject<HTMLElement \| null>` |  | The scrolling element. Defaults to the page. |
| `threshold` | `number` | `320` | Show after this many pixels. |
| `position` | `"fixed" \| "inline"` | `"fixed"` | fixed: pinned to the window corner. inline: placed by the parent (for previews). |

Source: [`src/kiln/components/wayfinding/BackToTop.tsx`](../../src/kiln/components/wayfinding/BackToTop.tsx)

## Scroll progress

How far down you have read, as a thin bar or a ring with the percentage, smoothed so it never jumps. How far down you have read, as a thin bar that fills (position it yourself: fixed to the top of the page, or sticky in a panel) or as a ring with the percentage in it. Either way it is smoothed with the firm spring, so a flick of the wheel never makes it jump, and it never re-renders while you scroll: the fill and the number are written straight from the scroll.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Any size in pixels
- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, high contrast
- Light and dark, and every colorway

### `ScrollProgress`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `container` | `RefObject<HTMLElement \| null>` |  | A scrolling element to follow; the window when left out. |
| `variant` | `"bar" \| "ring"` | `"bar"` | A thin bar (default), or a ring with the percentage in the middle. |
| `size` | `number` | `56` | Ring only: diameter in px. Default 56. |
| `stroke` | `number` | `5` | Ring only: stroke width in px. Default 5. |
| `showValue` | `boolean` | `true` | Ring only: show the percentage in the middle. Default true. |

Source: [`src/kiln/components/wayfinding/ScrollProgress.tsx`](../../src/kiln/components/wayfinding/ScrollProgress.tsx)

## Scroll checkpoints

A tick for each part of a long page, the current one longer; hover to preview a part, click to travel there. Checkpoints for a long page, like the marks beside a long conversation: one tick per section, the current one longer and in full ink. Hover or focus a tick to see what that part covers; click it to travel there with the page's own scroll, so scroll-linked effects play on the way. It follows the page by itself, or you can drive it with `value`. Each preview belongs to its own tick and fades, so nothing slides under the pointer.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Movement runs on Kiln's soft spring, using transform and opacity.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, calm, high contrast, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move through the ticks and show each preview |
| Enter or Space | Travel to that part of the page |

### `ScrollCheckpoints`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `Checkpoint[]` |  | What to show, in order. |
| `value` | `string` |  | Id of the checkpoint you are at. Leave it out and the component follows the page itself. |
| `onChange` | `(id: string) => void` |  | Called when the current checkpoint changes, by scrolling or by a click. |
| `side` | `"left" \| "right"` | `"right"` | Edge of the window it sits on. Default "right". |
| `container` | `RefObject<HTMLElement \| null>` |  | The scrolling element, when it isn't the page. |
| `line` | `number` | `0.45` | A checkpoint becomes current once its element's top passes this share of the window height. Default 0.45. |
| `position` | `"fixed" \| "inline"` | `"fixed"` | Where to place it: pinned to the window edge, or by the parent (for previews). Default "fixed". |

Source: [`src/kiln/components/wayfinding/ScrollCheckpoints.tsx`](../../src/kiln/components/wayfinding/ScrollCheckpoints.tsx)

## Scroll hint

The invitation at the foot of a first screen: a line and an arrow that nudges, which scrolls on when pressed. The quiet invitation at the foot of a first screen: a line of text and an arrow that nudges down every couple of seconds. It is a real button: pressed, it scrolls smoothly to `target` (instantly with reduced motion, and the arrow then stays still). Position it yourself.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- Accessibility: calm, reduced motion, high contrast
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Scroll to the next part |

### `ScrollHint`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `target` | `string` |  | Id of the element to scroll to when pressed. |
| `onClick` | `() => void` |  | Called when pressed, after scrolling to `target` if there is one. |
| `show` | `boolean` | `true` | Fades the hint in or out, e.g. once an intro has played. Default true. |

Source: [`src/kiln/components/wayfinding/ScrollHint.tsx`](../../src/kiln/components/wayfinding/ScrollHint.tsx)

## Table of contents

The headings of a long article, with the one you are reading marked as you scroll. The list of headings beside a long article. The one you are reading is marked, and a click takes you there.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move between the headings |
| Enter | Scroll to the heading and focus it |

### `TableOfContents`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` | `TocItem[]` |  | The headings, when you know them. Leave out to read them from `container`. |
| `container` | `RefObject<HTMLElement \| null>` |  | Read the headings from inside this element (those that match `selector`). |
| `selector` | `string` | `"h2, h3"` | Which elements in `container` count as headings. Default `"h2, h3"`. |
| `value` | `string` |  | Id of the heading you are at. Leave out and the list follows the scrolling itself. |
| `onChange` | `(id: string) => void` |  | Called with the new value. |
| `scroller` | `RefObject<HTMLElement \| null>` |  | The scrolling element, when it isn't the page. |
| `offset` | `number` | `96` | A heading becomes current once its top passes this many px from the top of the scroller. Default 96. |
| `sticky` | `boolean` | `true` | Stay in view while the page scrolls. Default true. Set `top` to say how far from the edge. |
| `top` | `number` | `24` | With `sticky`, how far from the top edge it stays, in pixels. |
| `title` | `string \| false` |  | Heading above the list; `false` hides it. Defaults to the `labels` title. |

Source: [`src/kiln/components/wayfinding/TableOfContents.tsx`](../../src/kiln/components/wayfinding/TableOfContents.tsx)
