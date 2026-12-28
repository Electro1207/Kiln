# Forms

Whole forms and the patterns inside them: sign-in, settings, editing in place, uploads and key–value lists.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Sign in, sign up, reset

One card for all three; fields come and go and the card eases to its new height. Sign in, sign up and forgot password as one card. Switching modes keeps the card in place: shared fields stay put, new ones fade in, and the card's height eases to fit.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- Accessibility: extended time, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move between fields, links and buttons |
| Enter | Submit |

### `AuthForms`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `initialMode` | `"sign-in" \| "sign-up" \| "forgot"` | `"sign-in"` | Which form shows first. |
| `onSubmit` (required) | `(mode: AuthMode, values: AuthValues) => Promise<void>` |  | Resolve to finish, reject (with a message) to show an error. |
| `providers` | `{ label: string; icon?: ReactNode; onClick: () => void }[]` | `[]` | Plain text buttons, e.g. [{ label: "Continue with GitHub", onClick }]. |
| `copy` | `AuthCopy` | `defaultCopy` | Titles, labels and messages for the three forms. |

Source: [`src/kiln/components/forms/AuthForms.tsx`](../../src/kiln/components/forms/AuthForms.tsx)

## Settings section

Label column beside a panel of controls, and a bar that rises when there are unsaved changes.

**How it works.** It is layout only: two columns when there is room, one when there isn't.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: reduced motion, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move through the controls |

### `SettingsSection`

One settings group in two columns: what it is on the left, the controls in a panel on the right. Stacks on phones.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `aside` | `ReactNode` |  | Extra notes under the description, e.g. a summary of the current values. |
| `children` (required) | `ReactNode` |  | What goes inside. |

### `SettingsRow`

A row inside a settings panel: title and description on the left, a control on the right.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `control` (required) | `ReactNode` |  | The switch, select or field on the right. |
| `htmlFor` | `string` |  | Id of the control, so pressing the label reaches it. |

Source: [`src/kiln/components/forms/SettingsSection.tsx`](../../src/kiln/components/forms/SettingsSection.tsx)

## Inline edit

Click or press Enter to edit text where it sits; Escape puts it back.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- Accessibility: large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter | Start editing, or save |
| Esc | Put the old text back |

### `InlineEdit`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `string` |  | The text; leave out to let the component keep it. |
| `defaultValue` | `string` | `""` | Starting text when uncontrolled. |
| `onChange` | `(v: string) => void` |  | Called with the saved text. |
| `label` (required) | `string` |  | Accessible name, e.g. "Ship name". |
| `placeholder` | `string` | `"Untitled"` | Shown while it is empty. |
| `textClassName` | `string` | `"text-sm"` | Type size and weight, shared by the text and the field. |
| `maxLength` | `number` | `80` | Longest text allowed. |

Source: [`src/kiln/components/forms/InlineEdit.tsx`](../../src/kiln/components/forms/InlineEdit.tsx)

## Avatar upload and cropper

Upload, then drag and zoom inside a round frame; the result is a 512px PNG. A round avatar with upload, crop and remove. The cropper opens beneath it; the saved picture cross-fades into the avatar.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Movement runs on Kiln's soft spring, using transform and opacity.

**Supports**

- Any size in pixels
- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Upload, try a sample, remove, cancel or use the picture |
| Arrow keys | Pan the picture in the cropper |

### `AvatarUpload`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `string \| null` |  | Controlled picture as a URL or data URL; null shows initials. Leave out to let the component keep its own. |
| `defaultValue` | `string \| null` | `null` | Where an uncontrolled avatar starts. Default null (initials). |
| `onChange` | `(dataUrl: string \| null) => void` |  | Called with the saved picture as a data URL, or null when removed. |
| `name` (required) | `string` |  | Used for the initials and the accessible name. |
| `size` | `number` | `96` | How big it is. |
| `sample` | `() => string` |  | Optional picture to try the cropper with when no file is at hand. |
| `cropperLabels` | `Partial<ImageCropperLabels>` |  | Text for the cropper that opens beneath the avatar. |

Source: [`src/kiln/components/forms/AvatarUpload.tsx`](../../src/kiln/components/forms/AvatarUpload.tsx)

## Key–value editor

Environment-variable rows with validation and secrets that stay masked until revealed.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Movement runs on Kiln's soft spring, using transform and opacity. Changes are spoken to screen readers through a live region.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: reduced motion, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move between key, value and row buttons |
| Enter on Add | Add a row and focus its key |

### `KeyValueEditor`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `rows` | `KeyValueRow[]` |  | The rows; leave out to let the component keep them. |
| `defaultRows` | `KeyValueRow[]` | `[]` | Starting rows when uncontrolled. |
| `onChange` | `(rows: KeyValueRow[]) => void` |  | Called with the new value. |
| `keyLabel` | `string` |  | Heading of the names column. |
| `valueLabel` | `string` |  | Heading of the values column. |
| `addLabel` | `string` |  | Text of the button that adds a row. |

Source: [`src/kiln/components/forms/KeyValueEditor.tsx`](../../src/kiln/components/forms/KeyValueEditor.tsx)

## Fieldset

A real fieldset and legend for a group of fields, with a description and a group error tied to it. A real `<fieldset>` and `<legend>` for a group of related fields: radios, checkboxes, an address.

**How it works.** It is a real `<fieldset>` and `<legend>`, with the description and error tied to it for screen readers.

**Supports**

- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: screen-reader hints, high contrast
- Light and dark, and every colorway

### `Fieldset`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `legend` (required) | `ReactNode` |  | The group's name, read before every field inside it. |
| `description` | `ReactNode` |  | Help text under the legend. Tied to the group with `aria-describedby`. |
| `error` | `ReactNode` |  | An error for the group as a whole ("Pick at least one"). Tied to the group and announced. |
| `disabled` | `boolean` |  | Disables every field inside, natively. |
| `bordered` | `boolean` |  | Draw a border and padding around the group. Default false. |
| `children` | `ReactNode` |  | What goes inside. |
| `legendClassName` | `string` |  | The `&lt;legend>` only. |

Source: [`src/kiln/components/forms/Fieldset.tsx`](../../src/kiln/components/forms/Fieldset.tsx)

## Error summary

Everything wrong with a form in one alert that takes focus; each line links to its field. The list of everything wrong with a form, shown above it after a failed submit. It takes focus, is announced as an alert, and each line is a link that jumps to its field.

**How it works.** Parts that stop against an edge move on a spring with no overshoot.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, screen-reader hints, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move between the error links |
| Enter | Jump to the field and focus it |

### `ErrorSummary`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `errors` (required) | `ErrorSummaryItem[]` |  | What is wrong, one entry per field. `id` is the id of the field's input. Empty hides the summary. |
| `title` | `ReactNode` |  | Heading. Defaults to "There are N problems with this form". |
| `autoFocus` | `boolean` | `true` | Move focus to the summary when errors appear. Default true. |
| `focusKey` | `string \| number` |  | Change this (a submit counter) to move focus to the summary again after another failed submit. |
| `onItemClick` | `(item: ErrorSummaryItem) => void` |  | Called after a link has focused its field. |

Source: [`src/kiln/components/forms/ErrorSummary.tsx`](../../src/kiln/components/forms/ErrorSummary.tsx)

## Image cropper

Pan and zoom a picture inside a round or square frame, with keys, and crop it to a PNG. Pan by dragging (or arrow keys), zoom with the slider, the wheel or + and −. The picture always covers the round frame: it eases back if pushed past an edge.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Any size in pixels
- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ← → ↑ ↓ | Move the picture by 10 px |
| Shift + arrows | Move by 40 px |
| + or − | Zoom in or out |
| Tab | Go to the zoom slider |

### `ImageCropper`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `src` (required) | `string` |  | Address of the file. |
| `size` | `number` | `240` | Diameter of the frame in px. |
| `maxZoom` | `number` | `3` | How far people can zoom in; 1 is the picture filling the frame. |
| `shape` | `"round" \| "square"` | `"round"` | Round, or square with rounded corners. |

Source: [`src/kiln/components/forms/ImageCropper.tsx`](../../src/kiln/components/forms/ImageCropper.tsx)
