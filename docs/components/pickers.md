# Pickers

Choosing from a list that opens: selects, comboboxes, tags, dates, times, slots and files.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Select

A custom listbox: arrow keys, type to jump, a tick on the chosen row. A single choice from a list, with keyboard navigation and typeahead.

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
| Enter, Space or ↓ | Open the list |
| ↑ ↓ | Move between options |
| Home or End | First or last option |
| A letter | Jump to the option that starts with it |
| Enter | Choose and close |
| Esc | Close and keep the old choice |

### `Select`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `options` (required) | `SelectOption[]` |  | The choices. |
| `value` | `string \| null` |  | Controlled value (`null` for nothing chosen). Leave out and use `defaultValue` to let it keep its own. |
| `defaultValue` | `string \| null` | `null` | Where it starts when it keeps its own value. |
| `onChange` | `(value: string) => void` |  | Called with the new value. |
| `open` | `boolean` |  | Controlled open state of the list. |
| `defaultOpen` | `boolean` | `false` | Whether it starts open. |
| `onOpenChange` | `(open: boolean) => void` |  | Called when it opens or closes. |
| `placeholder` | `string` |  | Shown while it is empty. |
| `label` | `string` |  | Visible label. Without one, pass `aria-label`. |
| `aria-label` | `string` |  | Its name for screen readers. |
| `size` | `Size` | `"md"` | How big it is. |
| `disabled` | `boolean` |  | Dimmed, and can't be used. |
| `triggerClassName` | `string` |  | The trigger button only. |

Source: [`src/kiln/components/pickers/Select.tsx`](../../src/kiln/components/pickers/Select.tsx)

## Combobox

Type to filter a long list; matches are marked and rows glide as the list narrows.

**How it works.** Its panel is drawn at the end of the page, so nothing clips it. It sits by its trigger, flips to stay on screen, and closes on Escape or a press outside. It keeps its own state when you leave the value out, and follows yours when you pass it. Movement runs on Kiln's soft spring, using transform and opacity. Scrolling is the browser's own, and it stretches and springs back at the edge. Changes are spoken to screen readers through a live region.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- Accessibility: calm, reduced motion, screen-reader hints, high contrast, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Type | Filter the list |
| ↑ ↓ | Move between matches |
| Enter | Choose the highlighted match |
| Esc | Close the list |

### `Highlight`

Bold the part of `text` that matches `query`.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `text` (required) | `string` |  | The text to show. |
| `query` (required) | `string` |  | The part to mark. |

### `Combobox`

A text box that filters a list as you type and picks one option.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `options` (required) | `ComboboxOption[]` |  | The choices. |
| `value` | `string \| null` |  | Controlled value (`null` for nothing). Leave out and use `defaultValue` to let it keep its own. |
| `defaultValue` | `string \| null` | `null` | Where it starts when it keeps its own value. |
| `onChange` | `(value: string \| null) => void` |  | Called with the new value. |
| `label` | `string` |  | Visible label, and its name for screen readers. |
| `placeholder` | `string` |  | Shown while it is empty. |
| `emptyText` | `string \| ((query: string) => string)` |  | Shown when nothing matches. |
| `size` | `Size` | `"md"` | Height and text size. Defaults to md. |

Source: [`src/kiln/components/pickers/Combobox.tsx`](../../src/kiln/components/pickers/Combobox.tsx)

## Tag input

Several values in one field. Backspace marks the last tag, a second press removes it. Chips in a text box, with suggestions. Controlled with `value` + `onChange`, or uncontrolled with `defaultValue`.

**How it works.** Its panel is drawn at the end of the page, so nothing clips it. It sits by its trigger, flips to stay on screen, and closes on Escape or a press outside. It keeps its own state when you leave the value out, and follows yours when you pass it. Movement runs on Kiln's soft spring, using transform and opacity. Scrolling is the browser's own, and it stretches and springs back at the edge. Changes are spoken to screen readers through a live region.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: large targets, colour-safe, calm, reduced motion, screen-reader hints
- Light and dark, and every colorway

### `TagInput`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `string[]` |  | Controlled tags. Leave out and use `defaultValue` to let the field keep its own. |
| `defaultValue` | `string[]` | `[]` | Where it starts when it keeps its own value. |
| `onChange` | `(value: string[]) => void` |  | Called with the new value. |
| `suggestions` | `string[]` | `[]` | Suggestions offered while typing. |
| `allowCustom` | `boolean` | `true` | Allow tags that are not in the suggestions. Default true. |
| `max` | `number` |  | Highest value. |
| `label` | `string` |  | Visible label, and its name for screen readers. |
| `placeholder` | `string` |  | Shown while it is empty. |
| `size` | `Size` | `"md"` | Minimum height of the box. Defaults to md. |

Source: [`src/kiln/components/pickers/TagInput.tsx`](../../src/kiln/components/pickers/TagInput.tsx)

## Chip filter

Toggle chips for filtering, one or several at a time. A row of toggle chips for filtering a list. Chips grow to make room for their tick, and their neighbours glide aside. Controlled with `value` + `onChange`, or uncontrolled with `defaultValue`.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- Accessibility: calm, reduced motion, high contrast, strong focus, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move between chips |
| Enter or Space | Turn a chip on or off |

### `ChipFilter`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `options` (required) | `ChipOption[]` |  | The choices. |
| `label` | `string` |  | Accessible name of the group. |
| `maxVisible` | `number` |  | Chips shown before the rest fold behind "+N more". Fewer choices at once are picked faster. Default 8; chips that are on never fold. |
| `multiple` | `true \| false` |  | Several chips can be on (default). |
| `value` | `string[] \| string \| null` |  | Selected values; leave out to let the component keep them. |
| `defaultValue` | `string[] \| string \| null` |  | Starting values when uncontrolled. |
| `onChange` | `(v: string[]) => void \| (v: string \| null) => void` |  | Called with the new value. |

Source: [`src/kiln/components/pickers/ChipFilter.tsx`](../../src/kiln/components/pickers/ChipFilter.tsx)

## Date picker

A calendar that slides by month, for one date or a range with presets.

**How it works.** Its panel is drawn at the end of the page, so nothing clips it. It sits by its trigger, flips to stay on screen, and closes on Escape or a press outside. It keeps its own state when you leave the value out, and follows yours when you pass it. Parts that stop against an edge move on a spring with no overshoot. Scrolling is the browser's own, and it stretches and springs back at the edge. Changes are spoken to screen readers through a live region. Dates and numbers are formatted by the browser's `Intl`.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Any `locale` for dates and numbers
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- Accessibility: calm, reduced motion, colour-safe, high contrast, strong focus, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ← → ↑ ↓ | Move between days |
| Page Up or Page Down | Previous or next month |
| Home or End | Start or end of the week |
| Enter or Space | Choose the day |
| Esc | Close the calendar |

### `Calendar`

A month grid for picking one date (`mode="single"`, the default) or a range (`mode="range"`). Arrow keys, Page Up/Down, Home and End move focus.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `min` | `Date` |  | Lowest value. |
| `max` | `Date` |  | Highest value. |
| `defaultMonth` | `Date` |  | Month shown first. Defaults to the selection or today. |
| `autoFocus` | `boolean` |  | Takes focus when it appears. |
| `locale` | `string` |  | BCP 47 locale for month and day names. Default: English (en-GB). The week still starts on Monday. |
| `mode` | `"single" \| "range"` |  | Pick one date or a range. |
| `value` | `Date \| null \| DateRange` |  | Controlled selection. Leave out and use `defaultValue` to let the calendar keep its own. |
| `defaultValue` | `Date \| null \| DateRange` |  | Starting selection when uncontrolled. Default: none. |
| `onChange` | `(d: Date) => void \| (r: DateRange) => void` |  | Called with the new value. |

### `DatePicker`

A button that opens a calendar. Controlled with `value` + `onChange`, or uncontrolled with `defaultValue`.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `Date \| null` |  | Selected date; leave out to let the component keep it. |
| `defaultValue` | `Date \| null` | `null` | Starting date when uncontrolled. |
| `onChange` | `(d: Date) => void` |  | Called with the new value. |
| `label` | `string` |  | Visible label, and its name for screen readers. |
| `placeholder` | `string` |  | Shown while it is empty. |
| `min` | `Date` |  | Lowest value. |
| `max` | `Date` |  | Highest value. |
| `size` | `Size` | `"md"` | Trigger height and text size. Defaults to md. |
| `locale` | `string` |  | BCP 47 locale for date text. Default: English (en-GB). |

### `DateRangePicker`

A button that opens a range calendar with presets. Controlled with `value` + `onChange`, or uncontrolled with `defaultValue`.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `DateRange` |  | Selected range; leave out to let the component keep it. |
| `defaultValue` | `DateRange` | `emptyRange` | Starting range when uncontrolled. |
| `onChange` | `(r: DateRange) => void` |  | Called with the new value. |
| `label` | `string` |  | Visible label, and its name for screen readers. |
| `placeholder` | `string` |  | Shown while it is empty. |
| `presets` | `RangePreset[]` |  | Ready-made ranges, such as the last 7 days. |
| `min` | `Date` |  | Lowest value. |
| `size` | `Size` | `"md"` | Trigger height and text size. Defaults to md. |
| `locale` | `string` |  | BCP 47 locale for date text. Default: English (en-GB). |

Source: [`src/kiln/components/pickers/DatePicker.tsx`](../../src/kiln/components/pickers/DatePicker.tsx)

## Time picker

Two scroll-snapping wheels, driven by native scrolling.

**How it works.** Its panel is drawn at the end of the page, so nothing clips it. It sits by its trigger, flips to stay on screen, and closes on Escape or a press outside. It keeps its own state when you leave the value out, and follows yours when you pass it. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- Accessibility: calm, reduced motion, high contrast, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ↑ ↓ | Earlier or later by one stop |
| Page Up or Page Down | Four stops at a time |
| Esc | Close the picker |

### `TimeWheels`

Hours and minutes as two wheels on a centre band.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` (required) | `Time` |  | The value. Pass it to control the component. |
| `onChange` (required) | `(t: Time) => void` |  | Called with the new value. |
| `minuteStep` | `number` | `5` | Minutes between two choices. |

### `TimePicker`

A button that opens hour and minute wheels. Controlled with `value` + `onChange`, or uncontrolled with `defaultValue`.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `Time \| null` |  | Selected time; leave out to let the component keep it. |
| `defaultValue` | `Time \| null` | `null` | Starting time when uncontrolled. |
| `onChange` | `(t: Time) => void` |  | Called with the new value. |
| `label` | `string` |  | Visible label, and its name for screen readers. |
| `placeholder` | `string` |  | Shown while it is empty. |
| `minuteStep` | `number` | `5` | Minutes between wheel stops. Defaults to 5. |
| `size` | `Size` | `"md"` | Trigger height and text size. Defaults to md. |

Source: [`src/kiln/components/pickers/TimePicker.tsx`](../../src/kiln/components/pickers/TimePicker.tsx)

## Booking

Length, day and time in the visitor's time zone, then details and a confirmation. A scheduler: pick a length, a day and a time (shown in the visitor's own time zone), then confirm with a name and email.

**How it works.** Scrolling is the browser's own, and it stretches and springs back at the edge. Changes are spoken to screen readers through a live region. Dates and numbers are formatted by the browser's `Intl`.

**Supports**

- Every word can be changed or translated with `labels`
- Any `locale` for dates and numbers
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion, screen-reader hints, high contrast, strong focus, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move between length, day, times and Next |
| Enter or Space | Pick a time |
| ← → ↑ ↓ | Move between days in the calendar |

### `BookingSlots`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `string` |  | Its heading. |
| `host` (required) | `{ name: string; avatar?: string; role?: string }` |  | Who the meeting is with. |
| `description` | `ReactNode` |  | A line under the title. |
| `durations` | `number[]` | `[15, 30, 60]` | Meeting lengths in minutes. |
| `getSlots` (required) | `(day: Date, minutes: number) => Date[]` |  | Free start times on a day, as real instants (any zone). Return [] for none. |
| `min` | `Date` |  | Lowest value. |
| `max` | `Date` |  | Highest value. |
| `onBook` (required) | `(b: Booking) => Promise<void>` |  | Called with the details. Return a promise and the button waits for it. |
| `locale` | `string` |  | BCP 47 locale for dates and times. Default: the browser's. |

Source: [`src/kiln/components/pickers/BookingSlots.tsx`](../../src/kiln/components/pickers/BookingSlots.tsx)

## File dropzone

Drag files in or browse; each upload reports progress and can be retried or removed. A drop area and file picker with type and size checks, and a list of the chosen files.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, high contrast, strong focus, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move to the browse button, then to each file's buttons |
| Enter or Space | Open the file picker, retry or remove |

### `FileDropzone`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `upload` | `UploadFn` | `simulated` | Uploads one file. Defaults to a simulated upload so the component works on its own. |
| `accept` | `string` |  | Same format as &lt;input accept>. |
| `maxSize` | `number` |  | Largest file in bytes. |
| `multiple` | `boolean` | `true` | Takes several files at once. |
| `label` | `string` |  | Visible label, and its name for screen readers. |
| `onComplete` | `(file: File) => void` |  | Called with each file once it has uploaded. |

Source: [`src/kiln/components/pickers/FileDropzone.tsx`](../../src/kiln/components/pickers/FileDropzone.tsx)

## Signature pad

Smooth strokes that follow pressure and speed, with undo, clear and PNG export. Sign with a finger, pen or mouse. Strokes are drawn straight onto a canvas as the pointer moves (no re-rendering), thicker with pen pressure or when moving slowly, and smoothed through midpoints. Undo removes the last stroke.

**How it works.** Icons that change share one cell and cross-fade through a small blur. Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- Accessibility: large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move to Undo, Clear, Type instead and Download |
| Enter on Type instead | Switch to a name field, drawn in a script style |

### `SignaturePad`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `label` | `string` |  | Visible label, and its name for screen readers. |
| `onChange` | `(empty: boolean) => void` |  | Called when the signature changes (after each stroke, undo or clear). |
| `minWidth` | `number` | `1.2` | Stroke width range in CSS pixels. |
| `maxWidth` | `number` | `3.6` | Thickest the line gets, in pixels. |
| `height` | `number` | `200` | Height in pixels. |
| `downloadName` | `string` |  | File name used by the built-in Download button. Leave out to hide it. |

Source: [`src/kiln/components/pickers/SignaturePad.tsx`](../../src/kiln/components/pickers/SignaturePad.tsx)

## Transfer list

Two listboxes with move buttons, filters and multi-select: pick several, send them across. Two lists and the buttons between them: pick several, move them across. Both lists are listboxes.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Scrolling is the browser's own, and it stretches and springs back at the edge. Changes are spoken to screen readers through a live region.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Every native attribute of its element
- Text and icons that follow its height (`scale`)
- A layout that follows its own box, not the window
- Accessibility: large targets, screen-reader hints, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | List, then its filter, buttons and the other list |
| ↑ ↓ | Move through the list and select |
| Shift + ↑ ↓ | Extend the selection |
| Ctrl + ↑ ↓ | Move without changing the selection |
| Space | Add or remove the current item |
| Ctrl + A | Select every item |
| Enter | Move the selection to the other list |

### `TransferList`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `TransferItem[]` |  | Everything that can be chosen. |
| `value` | `string[]` |  | Controlled: the ids in the chosen (right) list, in order. Leave out to let it keep its own. |
| `defaultValue` | `string[]` | `[]` | Where it starts when it keeps its own value. |
| `onChange` | `(ids: string[]) => void` |  | Called with the new value. |
| `titles` | `[string, string]` |  | Titles of the two lists. Defaults to the `labels` text. |
| `filterable` | `boolean` | `true` | Show a filter field above each list. Default true. |
| `height` | `number` | `240` | Height of each list in px. Default 240. |

Source: [`src/kiln/components/pickers/TransferList.tsx`](../../src/kiln/components/pickers/TransferList.tsx)

## Cascader

Choose one leaf of a tree through side-by-side columns, with arrow keys across them. Pick one leaf of a tree in side-by-side columns: country, then region, then city.

**How it works.** Its panel is drawn at the end of the page, so nothing clips it. It sits by its trigger, flips to stay on screen, and closes on Escape or a press outside. It keeps its own state when you leave the value out, and follows yours when you pass it. Icons that change share one cell and cross-fade through a small blur. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- Accessibility: reduced motion, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ↓ or Enter | Open the panel from the button |
| ↑ ↓ | Move within a column |
| → | Open the next column |
| ← | Back to the column before |
| Enter | Choose the highlighted leaf |
| Type letters | Jump to a matching row in this column |
| Esc | Close and return focus to the button |

### `Cascader`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `options` (required) | `CascaderOption[]` |  | The tree. A row with `children` opens another column; a row without is a choice. |
| `value` | `string[] \| null` |  | Controlled path of ids, from the first column to the last (`null` for nothing chosen). |
| `defaultValue` | `string[] \| null` | `null` | Where it starts when it keeps its own value. |
| `onChange` | `(path: string[]) => void` |  | Called with the new value. |
| `open` | `boolean` |  | Controlled open state of the panel. |
| `defaultOpen` | `boolean` | `false` | Whether it starts open. |
| `onOpenChange` | `(open: boolean) => void` |  | Called when it opens or closes. |
| `placeholder` | `string` |  | Shown while it is empty. |
| `label` | `string` |  | Visible label. Without one, pass `aria-label`. |
| `aria-label` | `string` |  | Its name for screen readers. |
| `size` | `Size` | `"md"` | How big it is. |
| `disabled` | `boolean` |  | Dimmed, and can't be used. |
| `separator` | `string` | `" / "` | Between the names of the chosen path on the trigger. Default " / ". |
| `triggerClassName` | `string` |  | The trigger button only. |

Source: [`src/kiln/components/pickers/Cascader.tsx`](../../src/kiln/components/pickers/Cascader.tsx)

## Time wheels

Hours and minutes as two scroll-snapping wheels on a centre band, with a choice of minute step.

**How it works.** Its panel is drawn at the end of the page, so nothing clips it. It sits by its trigger, flips to stay on screen, and closes on Escape or a press outside. It keeps its own state when you leave the value out, and follows yours when you pass it. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- Accessibility: reduced motion
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ↑ ↓ | Change the hour or minute |
| Tab | Move from the hours wheel to the minutes wheel |

### `TimeWheels`

Hours and minutes as two wheels on a centre band.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` (required) | `Time` |  | The value. Pass it to control the component. |
| `onChange` (required) | `(t: Time) => void` |  | Called with the new value. |
| `minuteStep` | `number` | `5` | Minutes between two choices. |

### `TimePicker`

A button that opens hour and minute wheels. Controlled with `value` + `onChange`, or uncontrolled with `defaultValue`.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `Time \| null` |  | Selected time; leave out to let the component keep it. |
| `defaultValue` | `Time \| null` | `null` | Starting time when uncontrolled. |
| `onChange` | `(t: Time) => void` |  | Called with the new value. |
| `label` | `string` |  | Visible label, and its name for screen readers. |
| `placeholder` | `string` |  | Shown while it is empty. |
| `minuteStep` | `number` | `5` | Minutes between wheel stops. Defaults to 5. |
| `size` | `Size` | `"md"` | Trigger height and text size. Defaults to md. |

Source: [`src/kiln/components/pickers/TimePicker.tsx`](../../src/kiln/components/pickers/TimePicker.tsx)
