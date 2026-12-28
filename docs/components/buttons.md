# Buttons & links

Everything you press: buttons, toggles, groups, copy, hold to confirm and links.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Button

The main way to act: five variants, three sizes, icons, and a loading state that keeps its width. The main action. Five variants, three sizes, optional icons, and loading and success states that keep its width: return a promise from `onClick` and both run by themselves. Extra props and `ref` go to the `<button>`; with `href` it is an `<a>` that looks the same.

**How it works.** An `onClick` that returns a promise drives it: a spinner after 150 ms, then a tick and one pulse. A rejected promise shows neither. Movement runs on Kiln's soft spring, using transform and opacity. Icons that change share one cell and cross-fade through a small blur. Changes are spoken to screen readers through a live region.

**Supports**

- Three sizes: sm, md and lg
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Every native attribute of its element
- Text and icons that follow its height (`scale`)
- Accessibility: reduced motion, calm, no flashing, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Press the button (a link with href takes Enter) |

### `Button`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `variant` | `"primary" \| "secondary" \| "ghost" \| "outline" \| "danger"` | `"primary"` | Which look to use. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | How big it is. |
| `shape` | `"theme" \| "pill" \| "square"` | `"theme"` | Corners: `theme` (default) uses `--k-radius-control`, `pill` is fully round, `square` has none. |
| `loading` | `boolean` | `false` | Shows the spinner and keeps the width. |
| `success` | `boolean` | `false` | Shows the tick and pulses. Only needed when you drive the state yourself: an `onClick` that returns a promise does it all alone. |
| `leading` | `ReactNode` |  | Icon before the label. |
| `trailing` | `ReactNode` |  | Icon after the label. |
| `children` | `ReactNode` |  | What goes inside. |
| `href` | `string` |  | Where it goes. |
| `external` | `boolean` |  | Opens in a new tab with `rel="noreferrer"`. Explicit `target` and `rel` still win. |

Source: [`src/kiln/components/buttons/Button.tsx`](../../src/kiln/components/buttons/Button.tsx)

## Icon button

A square or round button that shows only an icon and is named for screen readers. A square or round button with only an icon. Needs an `aria-label`. Sizes sm, md and lg are 32, 40 and 48px.

**How it works.** An `onClick` that returns a promise drives it: a spinner after 150 ms, then a tick and one pulse. A rejected promise shows neither. Icons that change share one cell and cross-fade through a small blur. Changes are spoken to screen readers through a live region.

**Supports**

- Three sizes: sm, md and lg
- Every native attribute of its element
- Text and icons that follow its height (`scale`)
- Accessibility: reduced motion, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Press the button |

### `IconButton`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `aria-label` (required) | `string` |  | Required: an icon-only button has no visible name. |
| `icon` (required) | `ReactNode` |  | The icon. |
| `variant` | `"solid" \| "soft" \| "ghost" \| "outline"` | `"ghost"` | Which look to use. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | How big it is. |
| `shape` | `"round" \| "square"` | `"round"` | Round, or square with rounded corners. |
| `doneLabel` | `string` | `"Done"` | Said to screen readers when an `onClick` that returns a promise has worked. Default "Done". |

Source: [`src/kiln/components/buttons/IconButton.tsx`](../../src/kiln/components/buttons/IconButton.tsx)

## Button group and split button

Related buttons joined into one strip, and a main action with its alternatives in a menu. Joins adjacent buttons into one strip. Children should be Buttons of the same size.

**How it works.** The strip only joins the corners and borders; each button keeps its own behaviour. The menu is Kiln's own dropdown.

**Supports**

- Text and icons that follow its height (`scale`)
- Accessibility: reduced motion, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move between the buttons in the strip |
| ↓ | Open the split button's menu |
| ↑ ↓ | Move through the menu items |
| Esc | Close the menu and return to its button |

### `ButtonGroup`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `label` | `string` |  | Visible label, and its name for screen readers. |

Source: [`src/kiln/components/buttons/ButtonGroup.tsx`](../../src/kiln/components/buttons/ButtonGroup.tsx)

## Toggle button

A button that stays on, with its icon swapping as it does.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Icons that change share one cell and cross-fade through a small blur.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Text and icons that follow its height (`scale`)
- Accessibility: reduced motion, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Press or release the button |

### `ToggleButton`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `pressed` | `boolean` |  | Controlled state. Leave out and use `defaultPressed` to let the button keep its own. |
| `defaultPressed` | `boolean` | `false` | Whether it starts pressed. |
| `onPressedChange` | `(v: boolean) => void` |  | Called when it is pressed or released. |
| `disabled` | `boolean` |  | Dimmed, and can't be used. |
| `children` | `ReactNode` |  | What goes inside. |
| `pressedChildren` | `ReactNode` |  | Label shown while pressed ("Saved"). Shares a cell with `children`, so the width never jumps. |
| `icon` | `ReactNode` |  | The icon. |
| `pressedIcon` | `ReactNode` |  | Shown instead of `icon` while pressed. |
| `size` | `Size` | `"md"` | How big it is. |
| `aria-label` | `string` |  | Its name for screen readers. |

Source: [`src/kiln/components/buttons/ToggleButton.tsx`](../../src/kiln/components/buttons/ToggleButton.tsx)

## Segmented control

Switch between views; the selection fades onto the one you pick. A row of mutually exclusive options; the chosen one gets a raised fill that fades in place.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Text and icons that follow its height (`scale`)
- Accessibility: high contrast, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ← → | Move to the previous or next option and choose it |
| Tab | Enter and leave the control (one stop) |

### `SegmentedControl`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `options` (required) | `Segment<T>[]` |  | The choices. |
| `value` | `T` |  | Controlled value. Leave out and use `defaultValue` (or nothing: the first option) to let it keep its own. |
| `defaultValue` | `T` |  | Where it starts when it keeps its own value. |
| `onChange` | `(v: T) => void` |  | Called with the new value. |
| `size` | `Size` | `"md"` | How big it is. |
| `label` | `string` |  | Accessible name for the group. |
| `fullWidth` | `boolean` |  | Stretch to the container's width, segments sharing it equally. |

Source: [`src/kiln/components/buttons/SegmentedControl.tsx`](../../src/kiln/components/buttons/SegmentedControl.tsx)

## Copy button

Copies text and confirms with a drawn tick. A button that copies text to the clipboard and confirms in place.

**How it works.** Icons that change share one cell and cross-fade through a small blur. Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- Accessibility: reduced motion, extended time, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Copy the text |

### `CopyButton`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` (required) | `string` |  | The value. Pass it to control the component. |
| `label` | `string` |  | Visible label, and its name for screen readers. |
| `copiedLabel` | `string` |  | Text shown for a moment after copying. |
| `showLabel` | `boolean` | `false` | Show the word next to the icon. |

Source: [`src/kiln/components/buttons/CopyButton.tsx`](../../src/kiln/components/buttons/CopyButton.tsx)

## Hold to confirm

For actions that cannot be undone: fills while held, rewinds when released early. For destructive actions: the visitor holds to confirm. Releasing early rewinds smoothly. Works with the pointer and with Space or Enter held. Under `extendedTime` there is nothing to hold: the first press arms it ("Press again to confirm", a few seconds) and the second press confirms.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render. Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Text and icons that follow its height (`scale`)
- Accessibility: extended time
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Hold Space or Enter | Fill the button; let go early to rewind |
| Esc | Cancel a hold |
| Enter or Space (extended time) | Press once to arm, press again within 4 seconds to confirm |

### `HoldButton`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `onConfirm` (required) | `() => void` |  | Called once it has been held for the full time. |
| `duration` | `number` | `1.2` | Seconds to hold. |
| `tone` | `"danger" \| "primary"` | `"danger"` | Which meaning its colour carries. |
| `doneLabel` | `ReactNode` |  | Text shown once it is confirmed. |

Source: [`src/kiln/components/buttons/HoldButton.tsx`](../../src/kiln/components/buttons/HoldButton.tsx)

## Magnetic button

A button that leans gently towards the pointer before you reach it. Wrap a button and it leans gently towards the pointer, then settles back. The pull starts in a margin around it, so it reacts before you arrive.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion
- Light and dark, and every colorway

### `Magnetic`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `strength` | `number` | `0.3` | How strongly it follows the pointer, 0..1. |
| `max` | `number` | `10` | Furthest it moves, px. |
| `zone` | `number` | `28` | How far outside the child the pull starts, px. |

Source: [`src/kiln/components/buttons/MagneticButton.tsx`](../../src/kiln/components/buttons/MagneticButton.tsx)

## Link

Inline text link with an underline that draws in from the left. Text link whose underline draws in from the left on hover and focus.

**How it works.** The underline is a background that grows from the left, so the text never moves.

**Supports**

- Your own icons with `icons`
- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, calm, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter | Follow the link |

### `Link`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `tone` | `"accent" \| "ink"` | `"accent"` | Which meaning its colour carries. |
| `external` | `boolean` |  | Opens in a new tab and shows an arrow. |

Source: [`src/kiln/components/buttons/Link.tsx`](../../src/kiln/components/buttons/Link.tsx)
