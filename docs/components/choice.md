# Choice controls

Checkboxes, radios, switches, sliders, stars and colours: picking from what is on screen.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Checkbox

A drawn tick, an indeterminate dash, and a group with select all. A checkbox with an optional label and description. Supports `"indeterminate"`.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Icons that change share one cell and cross-fade through a small blur.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, high contrast, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Space | Check or uncheck |

### `Checkbox`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `checked` | `CheckedState` |  | Controlled state. Leave out and use `defaultChecked` to let the box keep its own. |
| `defaultChecked` | `CheckedState` | `false` | Whether it starts on. |
| `onCheckedChange` | `(v: boolean) => void` |  | Called when it turns on or off. |
| `label` | `ReactNode` |  | Visible label, and its name for screen readers. |
| `description` | `ReactNode` |  | A line under the title. |
| `size` | `Size` | `"md"` | How big it is. |
| `disabled` | `boolean` |  | Dimmed, and can't be used. |
| `id` | `string` |  | Its id. |
| `name` | `string` |  | Its name. |

Source: [`src/kiln/components/choice-controls/Checkbox.tsx`](../../src/kiln/components/choice-controls/Checkbox.tsx)

## Radio group

One choice from a short list, as rows or as tiles whose ring fades in place. A group of radio options with arrow-key navigation. Controlled with `value` + `onChange`, or uncontrolled with `defaultValue`.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: high contrast, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ↑ ↓ ← → | Move to the next or previous enabled option and choose it |
| Tab | Enter and leave the group (one stop) |

### `RadioGroup`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `label` (required) | `string` |  | Visible group label; also its accessible name. |
| `options` (required) | `RadioOption<T>[]` |  | The choices. |
| `value` | `T` |  | Controlled value. Leave out and use `defaultValue` to let the group keep its own. |
| `defaultValue` | `T` |  | Where it starts when it keeps its own value. |
| `onChange` | `(v: T) => void` |  | Called with the new value. |
| `variant` | `"list" \| "card"` | `"list"` | Which look to use. |
| `columns` | `1 \| 2 \| 3` | `1` | How many columns there are when there is room. |
| `size` | `Size` | `"md"` | How big it is. |
| `hideLabel` | `boolean` |  | Hide the visible label but keep it as the accessible name. |

Source: [`src/kiln/components/choice-controls/RadioGroup.tsx`](../../src/kiln/components/choice-controls/RadioGroup.tsx)

## Switch

On or off, taking effect at once. The thumb stretches while pressed. An on/off control. `<Switch label="Wi-Fi" defaultChecked />` is enough to start.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Parts that stop against an edge move on a spring with no overshoot.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Every native attribute of its element
- Text and icons that follow its height (`scale`)
- Accessibility: reduced motion, high contrast, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Space or Enter | Turn on or off |

### `Switch`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `checked` | `boolean` |  | Controlled state. Leave out and use `defaultChecked` to let the switch keep its own. |
| `defaultChecked` | `boolean` | `false` | Whether it starts on. |
| `onCheckedChange` | `(v: boolean) => void` |  | Called when it turns on or off. |
| `label` | `ReactNode` |  | Visible label, and its name for screen readers. |
| `description` | `ReactNode` |  | A line under the title. |
| `size` | `Size` | `"md"` | How big it is. |
| `labelFirst` | `boolean` |  | Put the switch on the right of its label, as in settings rows. |

Source: [`src/kiln/components/choice-controls/Switch.tsx`](../../src/kiln/components/choice-controls/Switch.tsx)

## Slider

One value or a range, with a value bubble while dragging and full keyboard steps. One value, or a range when `value` has two numbers. Thumbs glide when the value jumps (a click on the track, a key) and track the finger 1:1 while dragged.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, high contrast, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ← → ↑ ↓ | Change by one step |
| Page Up or Page Down | Change by a tenth of the range |
| Home or End | Jump to the minimum or maximum |

### `Slider`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `number[]` |  | Controlled value: one number, or two for a range. Leave out and use `defaultValue` to let it keep its own. |
| `defaultValue` | `number[]` |  | Starting value when uncontrolled. Defaults to `[min]`. |
| `onChange` | `(v: number[]) => void` |  | Called with the new value. |
| `min` | `number` | `0` | Lowest value. |
| `max` | `number` | `100` | Highest value. |
| `step` | `number` | `1` | How far one step goes. |
| `label` | `string` |  | Visible label; the current value shows beside it. |
| `ariaLabel` | `string` |  | Accessible name when there is no visible `label`. |
| `format` | `(n: number) => string` | `String` | How a value is written in the label and bubble, e.g. `(n) => `${n}%``. |
| `showTicks` | `boolean` |  | Draws a small mark at every step. |

Source: [`src/kiln/components/choice-controls/Slider.tsx`](../../src/kiln/components/choice-controls/Slider.tsx)

## Rating

Stars with a hover preview and a small wave when picked. Star rating. The whole row owns the pointer: the value under it comes from the pointer's x across the row, so the gaps between stars are never dead zones. A pick makes the chosen stars hop in a wave.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it.

**Supports**

- Any size in pixels
- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- Accessibility: reduced motion, calm, colour-safe, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| → ↑ | One star more |
| ← ↓ | One star less |
| 0 to 9 | Set the rating |
| Home or End | No stars, or all stars |

### `Rating`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `number` |  | Controlled rating, 0 for none. Leave out to let the rating keep its own. |
| `defaultValue` | `number` | `0` | Where an uncontrolled rating starts. Default 0. |
| `onChange` | `(v: number) => void` |  | Called with the new rating, controlled or not. |
| `max` | `number` | `5` | Highest value. |
| `label` | `string` | `"Rating"` | Visible label, and its name for screen readers. |
| `size` | `Size \| number` | `"md"` | `sm`, `md` (default) or `lg`; or a star size in px. |
| `gap` | `number` | `4` | Space between stars in px. |
| `readOnly` | `boolean` |  | Shows the rating without letting people change it. |
| `hideLabel` | `boolean` |  | Keep the label for screen readers only. |
| `uiLabels` | `Partial<RatingLabels>` |  | Override any UI text. Merged over `ratingLabels`. |

Source: [`src/kiln/components/choice-controls/Rating.tsx`](../../src/kiln/components/choice-controls/Rating.tsx)

## Colour swatches

Pick one colour from a set; the ring fades onto it. Pick one colour. The ring slides to the choice; the tick pops in.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Movement runs on Kiln's soft spring, using transform and opacity.

**Supports**

- Controlled and uncontrolled use
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- Accessibility: reduced motion, colour-safe, high contrast, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ← → ↑ ↓ | Move to another colour and choose it |
| Tab | Enter and leave the group (one stop) |

### `ColorSwatches`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `label` | `string` | `"Colour"` | Visible label, and its name for screen readers. |
| `swatches` (required) | `Swatch[]` |  | Ready-made colours to pick from. |
| `value` | `string` |  | Controlled value. Leave out and use `defaultValue` (or nothing: the first swatch) to let it keep its own. |
| `defaultValue` | `string` |  | Where it starts when it keeps its own value. |
| `onChange` | `(v: string) => void` |  | Called with the new value. |

Source: [`src/kiln/components/choice-controls/ColorSwatches.tsx`](../../src/kiln/components/choice-controls/ColorSwatches.tsx)

## Colour picker

Saturation and brightness, hue and alpha, typed values, the screen eyedropper where supported, and saved swatches; inline or in a popover.

**How it works.** Its panel is drawn at the end of the page, so nothing clips it. It sits by its trigger, flips to stay on screen, and closes on Escape or a press outside. It keeps its own state when you leave the value out, and follows yours when you pass it. Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: high contrast, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ← → ↑ ↓ | Move the saturation and brightness point, or a hue or opacity slider |
| Shift with arrows | Move in larger steps |
| Enter | Commit a typed hex, rgb or hsl value |
| Esc | Close the popover |

### `ColorPickerPanel`

Saturation and brightness area, hue and alpha sliders, typed values and saved swatches. Dragging moves motion values only, so nothing re-renders mid-drag; `onChange` fires when a change is committed (release, Enter, a swatch).

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `string` |  | Controlled colour as a hex string. Leave out to let the picker keep its own. |
| `defaultValue` | `string` | `"#000000"` | Where an uncontrolled picker starts. Default `#000000`. |
| `onChange` | `(hex: string) => void` |  | Called with the new colour, controlled or not. |
| `swatches` | `string[]` |  | Ready-made colours to pick from. |
| `onSwatchesChange` | `(s: string[]) => void` |  | Called when someone saves or removes a swatch. |
| `alpha` | `boolean` | `true` | Adds a slider for transparency. |

### `ColorPicker`

A swatch button that opens the picker in a popover.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `string` |  | Controlled colour as a hex string. Leave out to let the picker keep its own. |
| `defaultValue` | `string` | `"#000000"` | Where an uncontrolled picker starts. Default `#000000`. |
| `onChange` | `(hex: string) => void` |  | Called with the new colour, controlled or not. |
| `label` | `string` | `"Colour"` | Visible label, and its name for screen readers. |
| `swatches` | `string[]` |  | Ready-made colours to pick from. |
| `onSwatchesChange` | `(s: string[]) => void` |  | Called when someone saves or removes a swatch. |
| `alpha` | `boolean` | `true` | Adds a slider for transparency. |

Source: [`src/kiln/components/choice-controls/ColorPicker.tsx`](../../src/kiln/components/choice-controls/ColorPicker.tsx)
