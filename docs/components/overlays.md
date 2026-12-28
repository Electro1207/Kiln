# Overlays

Things that float above the page: dialogs, drawers, popovers, tooltips, hover cards and the lightbox.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Dialog

A modal window that grows in from 96%; on a phone it becomes a bottom sheet you can drag away. A modal window. Scales up from 96% on desktop; on a phone it becomes a bottom sheet you can drag down to close.

**How it works.** It is a real overlay: focus is kept inside and given back on close, the page behind stops scrolling, and Escape closes the top layer only. Parts that stop against an edge move on a spring with no overshoot. Scrolling is the browser's own, and it stretches and springs back at the edge. Dragging past the end meets resistance, then springs back.

**Supports**

- Three sizes: sm, md and lg
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, strong focus, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab or Shift+Tab | Move between controls; focus stays inside the window |
| Esc | Close |

### `Dialog`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `open` (required) | `boolean` |  | Whether it is open. |
| `onOpenChange` (required) | `(open: boolean) => void` |  | Called when it opens or closes. |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `children` | `ReactNode` |  | What goes inside. |
| `footer` | `ReactNode` |  | Buttons, right-aligned on desktop, stacked full width on a phone. |
| `size` | `"sm" \| "md" \| "lg"` |  | How big it is. |
| `dismissible` | `boolean` |  | Close on scrim click and Esc. Default true. |
| `role` | `"dialog" \| "alertdialog"` |  | "alertdialog" for confirmations that need an answer. |
| `hideClose` | `boolean` |  | Hide the corner close button. |

Source: [`src/kiln/components/overlays/Dialog.tsx`](../../src/kiln/components/overlays/Dialog.tsx)

## Alert dialog

A confirmation that must be answered, with a spinner while the action runs. A confirmation that must be answered. Esc and the scrim count as "cancel".

**How it works.** It is a Dialog that waits for your `onConfirm` promise, and closes only once it has worked.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, strong focus, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab or Shift+Tab | Move between Cancel and the confirm button |
| Esc | Cancel |

### `AlertDialog`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `open` (required) | `boolean` |  | Whether it is open. |
| `onOpenChange` (required) | `(open: boolean) => void` |  | Called when it opens or closes. |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` (required) | `ReactNode` |  | A line under the title. |
| `confirmLabel` (required) | `string` |  | Text of the button that goes ahead. |
| `cancelLabel` | `string` |  | Text of the button that backs out. |
| `tone` | `"danger" \| "default"` | `"default"` | "danger" paints the confirm button red. |
| `onConfirm` (required) | `() => void \| Promise<void>` |  | May return a promise; the button shows a spinner until it settles, then the dialog closes. |

Source: [`src/kiln/components/overlays/AlertDialog.tsx`](../../src/kiln/components/overlays/AlertDialog.tsx)

## Drawer

A panel from the left, right or bottom edge. Flick it back to close. A panel that slides in from an edge. Drag it back towards its edge to close; a quick flick is enough.

**How it works.** It is a real overlay: focus is kept inside and given back on close, the page behind stops scrolling, and Escape closes the top layer only. Parts that stop against an edge move on a spring with no overshoot. Scrolling is the browser's own, and it stretches and springs back at the edge. Dragging past the end meets resistance, then springs back.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, strong focus, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab or Shift+Tab | Move between controls; focus stays inside the panel |
| Esc | Close |

### `Drawer`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `open` (required) | `boolean` |  | Whether it is open. |
| `onOpenChange` (required) | `(open: boolean) => void` |  | Called when it opens or closes. |
| `side` | `"left" \| "right" \| "bottom"` |  | Which side it opens on. |
| `title` | `ReactNode` |  | Shown as the drawer's heading and its accessible name. |
| `label` | `string` |  | Accessible name when there is no visible title. |
| `children` | `ReactNode` |  | What goes inside. |
| `footer` | `ReactNode` |  | Goes at the bottom. |
| `width` | `number` |  | Width for left/right drawers. Default 360px (capped at 88vw). |
| `bodyClassName` | `string` |  | Classes for the body around `children`; e.g. "p-0 overflow-hidden" for content that scrolls itself. |

Source: [`src/kiln/components/overlays/Drawer.tsx`](../../src/kiln/components/overlays/Drawer.tsx)

## Popover

A small panel tied to its trigger that flips to stay on screen. A small floating panel tied to a trigger. Closes on Esc, outside click, or `close()`.

**How it works.** It is a real overlay: focus is kept inside and given back on close, the page behind stops scrolling, and Escape closes the top layer only. It keeps its own state when you leave the value out, and follows yours when you pass it.

**Supports**

- Controlled and uncontrolled use
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Open from the button |
| Esc | Close and return to the button |

### `Popover`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `trigger` (required) | `ReactElement<TriggerProps>` |  | The element that opens it: a Button or any element that accepts a ref. |
| `children` (required) | `ReactNode \| ((close: () => void) => ReactNode)` |  | What goes inside. |
| `side` | `Side` | `"bottom"` | Which side it opens on. |
| `align` | `Align` | `"center"` | Which edge it lines up with. |
| `open` | `boolean` |  | Controlled open state. Leave out to let the popover keep its own. |
| `defaultOpen` | `boolean` | `false` | Whether the uncontrolled popover starts open. Default false. |
| `onOpenChange` | `(open: boolean) => void` |  | Called when it opens or closes, controlled or not. |
| `label` | `string` |  | Accessible name for the panel. |
| `bare` | `boolean` |  | No padding and no width rules: the content sets its own size (menus, inboxes). |

Source: [`src/kiln/components/overlays/Popover.tsx`](../../src/kiln/components/overlays/Popover.tsx)

## Tooltip

A short label on hover or keyboard focus; once one is open, its neighbours open instantly. A short label on hover or keyboard focus. Not for anything the user must read to act. Meets WCAG 1.4.13: the pointer can move onto the tip without it closing, Esc dismisses it, and it stays while the trigger is hovered or focused.

**How it works.** It is a real overlay: focus is kept inside and given back on close, the page behind stops scrolling, and Escape closes the top layer only. Movement runs on Kiln's soft spring, using transform and opacity.

**Supports**

- Text and icons that follow its height (`scale`)
- Accessibility: extended time
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Focus the trigger; the tip appears and stays while it has focus |
| Esc | Dismiss the tip without moving focus |

### `Tooltip`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `content` (required) | `ReactNode` |  | What it shows. |
| `children` (required) | `ReactElement<TriggerProps>` |  | What goes inside. |
| `side` | `Side` | `"top"` | Which side it opens on. |
| `delay` | `number` | `450` | Delay before the first tooltip opens, in ms. |

Source: [`src/kiln/components/overlays/Tooltip.tsx`](../../src/kiln/components/overlays/Tooltip.tsx)

## Hover card

A rich preview of a person or link that stays while you read it. A rich preview that opens when a link is hovered or focused, and stays open while the pointer is on it.

**How it works.** It is a real overlay: focus is kept inside and given back on close, the page behind stops scrolling, and Escape closes the top layer only.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: extended time, reduced motion
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Focus the link; the card opens |
| Esc | Close the card |

### `HoverCard`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactElement<TriggerProps>` |  | What goes inside. |
| `content` (required) | `ReactNode` |  | What it shows. |
| `side` | `Side` | `"bottom"` | Which side it opens on. |
| `align` | `Align` | `"start"` | Which edge it lines up with. |
| `openDelay` | `number` | `380` | Milliseconds to wait before it opens. |
| `closeDelay` | `number` | `180` | Milliseconds to wait before it closes, so the pointer can cross to it. |

Source: [`src/kiln/components/overlays/HoverCard.tsx`](../../src/kiln/components/overlays/HoverCard.tsx)

## Lightbox

A picture grows from its thumbnail to the full screen and back. Arrow keys step through. A row of pictures; click one and it grows into the full screen from where it sits. Arrow keys or a swipe step through (pictures cross-fade in place), and Esc, the close button or a click puts the picture shown back into its own thumbnail. The grow and the return are one transform (translate + scale) on the big picture, measured from the thumbnail at that moment, so nothing re-lays out while it moves.

**How it works.** It is a real overlay: focus is kept inside and given back on close, the page behind stops scrolling, and Escape closes the top layer only. Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render. Dragging past the end meets resistance, then springs back.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, strong focus, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter | Open a thumbnail |
| ← → | Previous or next picture |
| Esc | Close and return to the thumbnail |

### `Lightbox`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `images` (required) | `LightboxImage[]` |  | The pictures, in order. |
| `rowHeight` | `number` | `168` | Thumbnail row height in px. |
| `gap` | `number` | `8` | Gap between thumbnails in px. |
| `radius` | `number` | `10` | Thumbnail corner radius in px. |

Source: [`src/kiln/components/overlays/Lightbox.tsx`](../../src/kiln/components/overlays/Lightbox.tsx)

## Type-to-confirm dialog

A confirmation whose button stays off until the person types the name of what they are deleting. A confirmation for something that cannot be undone: the button stays off until the person types the name of what they are deleting.

**How it works.** Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Text and icons that follow its height (`scale`)
- Accessibility: screen-reader hints, extended time, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Stays inside the dialog |
| Enter | Confirm, once the text matches |
| Esc | Cancel |

### `TypeToConfirmDialog`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `open` (required) | `boolean` |  | Whether it is open. |
| `onOpenChange` (required) | `(open: boolean) => void` |  | Called when it opens or closes. |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | What will happen, and that it cannot be undone. |
| `confirmText` (required) | `string` |  | The exact text the person has to type, such as the name of the thing being deleted. |
| `confirmLabel` | `string` | `"Delete"` | Label of the confirm button. Default "Delete". |
| `cancelLabel` | `string` |  | Text of the button that backs out. |
| `tone` | `"danger" \| "default"` | `"danger"` | "danger" (default) paints the confirm button red. |
| `caseSensitive` | `boolean` | `true` | Match capitals exactly. Default true. |
| `onConfirm` (required) | `() => void \| Promise<void>` |  | May return a promise; the button shows a spinner until it settles, then the dialog closes. |
| `placeholder` | `string` |  | Placeholder of the field. Defaults to the text to type. |

Source: [`src/kiln/components/overlays/TypeToConfirmDialog.tsx`](../../src/kiln/components/overlays/TypeToConfirmDialog.tsx)
