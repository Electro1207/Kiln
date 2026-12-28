# Text input

Fields you type into, from a single line to rich text, with codes, phone numbers, money and mentions.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Text field

Label above, hint below; errors arrive with a small shake, and a clear button appears once there is text. A labelled text input: native `<input>` props plus label, hint, error, icons and a clear button.

**How it works.** It is a real `<input>` inside a drawn box, so forms, autofill and form libraries work unchanged.

**Supports**

- Three sizes: sm, md and lg
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Every native attribute of its element
- Text and icons that follow its height (`scale`)
- Accessibility: calm, reduced motion, high contrast, strong focus, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move to the field, then to its clear button |
| Enter or Space | Press the clear button |

### `TextField`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `label` | `ReactNode` |  | Visible label. Without one, pass `aria-label`. |
| `hint` | `ReactNode` |  | Help text under the field; replaced by `error` while there is one. |
| `error` | `ReactNode` |  | Error text; it replaces the hint. |
| `leading` | `ReactNode` |  | Goes before the content. |
| `trailing` | `ReactNode` |  | Goes after the content. |
| `clearable` | `boolean` |  | Shows an × that empties the field (controlled use: pass onClear). |
| `onClear` | `() => void` |  | Called when the clear button is pressed. |
| `optional` | `boolean` |  | Writes "optional" beside the label. |
| `size` | `Size` | `"md"` | How big it is. |
| `onValueChange` | `(value: string) => void` |  | Called with the new text. `onChange` still receives the native event. |
| `containerClassName` | `string` |  | Root (label, box and message). `className` styles the `&lt;input>` itself. |
| `boxClassName` | `string` |  | The bordered box around the input. Use it for a custom height or width. |

Source: [`src/kiln/components/text-input/TextField.tsx`](../../src/kiln/components/text-input/TextField.tsx)

## Textarea

Grows smoothly with its text and counts characters against a limit. Grows with its text, eased rather than jumping line by line.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Three sizes: sm, md and lg
- Every native attribute of its element
- Text and icons that follow its height (`scale`)
- Accessibility: calm, reduced motion, high contrast, strong focus
- Light and dark, and every colorway

### `Textarea`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `label` | `ReactNode` |  | Visible label, and its name for screen readers. |
| `hint` | `ReactNode` |  | Help text under the field. |
| `error` | `ReactNode` |  | Error text; it replaces the hint. |
| `minRows` | `number` | `3` | Height bounds in lines: it grows with the text between them. |
| `maxRows` | `number` | `10` | How many lines it grows to before it scrolls. |
| `showCount` | `boolean` |  | Show "n / maxLength" by the label. |
| `onValueChange` | `(value: string) => void` |  | Called with the new text. `onChange` still receives the native event. |
| `size` | `Size` | `"md"` | Text size and padding. Defaults to md. |
| `containerClassName` | `string` |  | Root (label, box and message). `className` styles the `&lt;textarea>` itself. |

Source: [`src/kiln/components/text-input/Textarea.tsx`](../../src/kiln/components/text-input/Textarea.tsx)

## Password field

Show and hide, plus a strength meter and the rules it is measured against. A password input with show/hide and, for new passwords, a strength meter and rule list.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Movement runs on Kiln's soft spring, using transform and opacity. Icons that change share one cell and cross-fade through a small blur. Changes are spoken to screen readers through a live region.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Every native attribute of its element
- Text and icons that follow its height (`scale`)
- A layout that follows its own box, not the window
- Accessibility: colour-safe, screen-reader hints, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move to the Show password button |
| Space or Enter | Show or hide the password |

### `PasswordField`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `string` |  | Controlled text. Leave out and use `defaultValue` to let the field keep its own. |
| `defaultValue` | `string` | `""` | Where it starts when it keeps its own value. |
| `onValueChange` | `(v: string) => void` |  | Called with the new text. |
| `size` | `Size` | `"md"` | How big it is. |
| `label` | `ReactNode` | `"Password"` | Visible label, and its name for screen readers. |
| `error` | `ReactNode` |  | Error text; it replaces the hint. |
| `meter` | `boolean` |  | Show the strength meter and rule list (for new passwords). |
| `rules` | `PasswordRule[]` | `defaultPasswordRules` | The rules it is checked against. |

Source: [`src/kiln/components/text-input/PasswordField.tsx`](../../src/kiln/components/text-input/PasswordField.tsx)

## Search field

A rounded search box with a shortcut hint at rest and a clear button once typed in. A rounded search box. Shows a shortcut hint at rest, a clear button once typed in.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Every native attribute of its element
- Text and icons that follow its height (`scale`)
- Accessibility: calm, reduced motion, high contrast, strong focus, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Esc | Clear the text |
| Tab | Move to the clear button |

### `SearchField`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `string` |  | Controlled text. Leave out and use `defaultValue` to let the field keep its own. |
| `defaultValue` | `string` | `""` | Where it starts when it keeps its own value. |
| `onValueChange` | `(v: string) => void` |  | Called with the new text. |
| `shortcut` | `string` |  | A key hint shown at rest, e.g. "/" or "Ctrl K". |
| `loading` | `boolean` |  | Swap the magnifier for a spinner while results load. |
| `size` | `Size` | `"md"` | How big it is. |

Source: [`src/kiln/components/text-input/SearchField.tsx`](../../src/kiln/components/text-input/SearchField.tsx)

## Number field

A stepper whose digits roll; hold a button to count quickly, or type a number. A number input with stepper buttons and arrow-key stepping. Controlled with `value` + `onChange`, or uncontrolled with `defaultValue`.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- Accessibility: calm, reduced motion, high contrast, strong focus, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ↑ ↓ | Add or take away one step |
| Type | Enter a number; Enter or leaving the field applies it |

### `NumberField`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `number` |  | Controlled number. Leave out and use `defaultValue` to let the field keep its own. |
| `defaultValue` | `number` |  | Starting number when uncontrolled. Defaults to `min` when it is finite, else 0. |
| `onChange` | `(v: number) => void` |  | Called with the new value. |
| `size` | `Size` | `"md"` | How big it is. |
| `min` | `number` | `-Infinity` | Lowest value. |
| `max` | `number` | `Infinity` | Highest value. |
| `step` | `number` | `1` | How far one step goes. |
| `label` | `ReactNode` |  | Visible label, and its name for screen readers. |
| `suffix` | `ReactNode` |  | Shown after the number, such as a unit. |

Source: [`src/kiln/components/text-input/NumberField.tsx`](../../src/kiln/components/text-input/NumberField.tsx)

## One-time code

Six boxes on one real input, so paste and SMS autofill work.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Changes are spoken to screen readers through a live region.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Text and icons that follow its height (`scale`)
- Accessibility: large targets, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| 0 to 9 | Type the code |
| Ctrl or Cmd + V | Paste the whole code at once, spaces and dashes are ignored |

### `OTPInput`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `length` | `number` | `6` | How many digits the code has. |
| `value` | `string` |  | Controlled code. Leave out and use `defaultValue` to let the field keep its own. |
| `defaultValue` | `string` | `""` | Where it starts when it keeps its own value. |
| `onChange` | `(v: string) => void` |  | Called with the new value. |
| `onComplete` | `(v: string) => void` |  | Called with the code once every box is filled. |
| `label` | `string` |  | Visible label, and its name for screen readers. |
| `error` | `boolean` |  | Turn true to show a refusal: the row nudges, the way a wrong key does. |
| `disabled` | `boolean` |  | Dimmed, and can't be used. |

Source: [`src/kiln/components/text-input/OTPInput.tsx`](../../src/kiln/components/text-input/OTPInput.tsx)

## Phone input

A searchable country code and a number that formats as you type, with the caret kept in place.

**How it works.** Its panel is drawn at the end of the page, so nothing clips it. It sits by its trigger, flips to stay on screen, and closes on Escape or a press outside. It keeps its own state when you leave the value out, and follows yours when you pass it. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- Accessibility: calm, reduced motion, high contrast, strong focus, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move from the country button to the number |
| ↑ ↓ | Move between countries in the list |
| Enter | Choose the country |

### `PhoneInput`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `PhoneValue` |  | The number; leave out to let the component keep it. |
| `defaultValue` | `PhoneValue` |  | Starting number when uncontrolled. Defaults to the first country, empty. |
| `onChange` | `(v: PhoneValue) => void` |  | Called with the new value. |
| `countries` | `Country[]` | `COUNTRIES` | Countries to offer. Defaults to a short starter list. |
| `label` | `ReactNode` |  | Visible label, and its name for screen readers. |
| `hint` | `ReactNode` |  | Help text under the field. |
| `size` | `Size` | `"md"` | Height and text size. Defaults to md. |

Source: [`src/kiln/components/text-input/PhoneInput.tsx`](../../src/kiln/components/text-input/PhoneInput.tsx)

## Currency input

Money formatted for the locale as you type; stored in minor units. Money, formatted for the locale as you type (grouping, decimal mark, symbol), with the caret kept beside the digit it was next to. The value is a number of minor units (cents), or null when empty. Controlled with `value` + `onChange`, or uncontrolled with `defaultValue`.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Dates and numbers are formatted by the browser's `Intl`.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Any `locale` for dates and numbers
- Text and icons that follow its height (`scale`)
- Accessibility: high contrast, strong focus
- Light and dark, and every colorway

### `CurrencyInput`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `number \| null` |  | Amount in minor units; leave out to let the component keep it. |
| `defaultValue` | `number \| null` | `null` | Starting amount when uncontrolled. |
| `onChange` | `(cents: number \| null) => void` |  | Called with the new value. |
| `currency` | `string` | `"USD"` | ISO 4217 code, e.g. `"EUR"`. |
| `locale` | `string` | `"en-US"` | Locale for dates and numbers. |
| `label` | `ReactNode` |  | Visible label, and its name for screen readers. |
| `hint` | `ReactNode` |  | Help text under the field. |
| `error` | `ReactNode` |  | Error text; it replaces the hint. |
| `max` | `number` |  | Largest amount in minor units. |
| `size` | `Size` | `"md"` | Height and text size. Defaults to md. |
| `placeholder` | `string` |  | Shown while it is empty. |

Source: [`src/kiln/components/text-input/CurrencyInput.tsx`](../../src/kiln/components/text-input/CurrencyInput.tsx)

## Placeholder input

Example questions cycle while empty; sent text drifts up and dissolves. A search-style field whose placeholder cycles through examples while it is empty. Sending the text makes it drift up and dissolve, letter by letter, as the field clears.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Movement runs on Kiln's soft spring, using transform and opacity.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- Accessibility: calm, reduced motion, high contrast, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter | Send the text |

### `PlaceholderInput`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `placeholders` (required) | `string[]` |  | Suggestions shown in turn while the field is empty. |
| `value` | `string` |  | Controlled text. Leave out to let the field keep its own; it clears after a send. |
| `defaultValue` | `string` | `""` | Where uncontrolled text starts. Default empty. |
| `onChange` | `(value: string) => void` |  | Called with the new text, controlled or not. |
| `onSubmit` (required) | `(value: string) => void` |  | Called with the text when it is sent. |
| `label` (required) | `string` |  | Visible label, and its name for screen readers. |
| `interval` | `number` | `3000` | ms each placeholder stays. |

Source: [`src/kiln/components/text-input/PlaceholderInput.tsx`](../../src/kiln/components/text-input/PlaceholderInput.tsx)

## Mentions

Type @ to suggest people; picked names become tokens.

**How it works.** Its panel is drawn at the end of the page, so nothing clips it. It sits by its trigger, flips to stay on screen, and closes on Escape or a press outside. It keeps its own state when you leave the value out, and follows yours when you pass it. Changes are spoken to screen readers through a live region.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: screen-reader hints, high contrast, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| @ | Start a mention |
| ↑ ↓ | Move between people |
| Enter or Tab | Insert the person |
| Esc | Close the list |

### `MentionsTextarea`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `people` (required) | `Mentionable[]` |  | The people who can be mentioned. |
| `value` | `string` |  | Controlled text, mentions written as `@[Name](id)`. Leave out and use `defaultValue` to let the box keep its own. |
| `defaultValue` | `string` |  | Starting text when uncontrolled, in the same `@[Name](id)` form. |
| `onValueChange` | `(text: string) => void` |  | Fires with the serialised text on every edit, controlled or not. |
| `onChange` | `(value: { text: string; mentions: string[] }) => void` |  | Fires on every edit with the text and the ids mentioned in it. |
| `label` | `string` |  | Visible label, and its name for screen readers. |
| `placeholder` | `string` |  | Shown while it is empty. |
| `minRows` | `number` | `3` | How many lines it starts with. |

Source: [`src/kiln/components/text-input/MentionsTextarea.tsx`](../../src/kiln/components/text-input/MentionsTextarea.tsx)

## Masked input

A text field that formats as you type (phone, plate, card) and keeps the caret where you are. A text field that formats as you type (phone, plate, code). The caret stays where you are typing.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Text and icons that follow its height (`scale`)
- Accessibility: large targets, text size, high contrast
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Type or paste | Punctuation is added for you; extra characters are ignored |
| Backspace | Deletes the digit before the caret, stepping over punctuation |

### `MaskedInput`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `mask` (required) | `Mask` |  | The pattern: `"(999) 999-9999"`, `"AA-9999"`, or a function from the raw text to a pattern. |
| `value` | `string` |  | The raw value, without punctuation (`"5551234567"`). Leave out to let the field keep its own. |
| `defaultValue` | `string` | `""` | Where it starts when it keeps its own value. |
| `onValueChange` | `(raw: string) => void` |  | Called with the raw value, without punctuation. |
| `onComplete` | `(raw: string) => void` |  | Called once when every slot of the mask is filled. |
| `uppercase` | `boolean` |  | Turn letters into capitals as they are typed. |

Source: [`src/kiln/components/text-input/MaskedInput.tsx`](../../src/kiln/components/text-input/MaskedInput.tsx)

## Rich text

A light editor with a toolbar, shortcuts, markdown shortcuts and clean HTML out. A light rich-text box: toolbar, keyboard shortcuts and markdown shortcuts (**bold**, *italic*, `code`, ~~strike~~, "- " or "1. " lists, "> " quotes). Pasted content arrives as plain text. `onChange` gets clean HTML.

**How it works.** Its panel is drawn at the end of the page, so nothing clips it. It sits by its trigger, flips to stay on screen, and closes on Escape or a press outside. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Enter and leave the toolbar (it is one stop) |
| ← → | Move between tools |
| Home or End | First or last tool |
| Ctrl or Cmd + B, I, U | Bold, italic, underline |

### `RichTextEditor`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `string` |  | Controlled HTML. Leave out to let the editor keep its own. |
| `defaultValue` | `string` |  | Where the uncontrolled editor starts. Default empty. |
| `defaultHTML` | `string` |  | Same as `defaultValue`; kept for existing code. |
| `onChange` | `(html: string) => void` |  | Called with clean HTML as it changes, controlled or not. |
| `label` | `string` |  | Visible label, and its name for screen readers. |
| `placeholder` | `string` |  | Shown while it is empty. |
| `minHeight` | `number` | `160` | Smallest height, in pixels. |

Source: [`src/kiln/components/text-input/RichTextEditor.tsx`](../../src/kiln/components/text-input/RichTextEditor.tsx)
