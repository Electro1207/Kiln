# Developer tools

For people who read code: diffs, JSON, a terminal and a live log.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Diff viewer

Two versions side by side or unified, with the changed words marked and unchanged stretches folded away. Two versions of a file, side by side or unified. Changed lines are paired and the words that changed are marked; long unchanged stretches fold away and open in place.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: colour-safe, high contrast, calm, reduced motion
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ← → | Switch between Split and Unified |
| Tab | Move to Show unchanged lines buttons |

### `DiffViewer`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `oldText` (required) | `string` |  | The text before. |
| `newText` (required) | `string` |  | The text after. |
| `filename` (required) | `string` |  | Name shown above the code. |
| `context` | `number` | `3` | Unchanged lines kept around each change before the rest folds away. |
| `defaultView` | `"split" \| "unified"` | `"split"` | Where the uncontrolled view starts. Narrow containers still start unified until someone picks. |
| `view` | `"split" \| "unified"` |  | Controlled view. Leave out to let the viewer keep its own. |
| `onViewChange` | `(view: "split" \| "unified") => void` |  | Called with the view someone picks, controlled or not. |

Source: [`src/kiln/components/dev-tools/DiffViewer.tsx`](../../src/kiln/components/dev-tools/DiffViewer.tsx)

## JSON viewer

A document as a tree: fold branches, copy any path or value, and search to open what matches. A JSON document as a tree. Branches fold and unfold; every row can copy its path or its value; search marks matches and opens the branches that hold them.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ↑ ↓ | Move between rows |
| → ← | Open or close a branch |
| Tab | Move to a row's copy buttons |

### `JSONViewer`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `data` (required) | `unknown` |  | The numbers to draw. |
| `title` | `string` |  | Its heading. |
| `defaultDepth` | `number` | `1` | How many levels start open when `defaultExpanded` is not given. |
| `expanded` | `Set<string>` |  | Controlled set of open branch paths, e.g. `$`, `$.crew`, `$.crew[0]`. Leave out to let the viewer keep its own. |
| `defaultExpanded` | `Set<string>` |  | Where the uncontrolled open branches start. Default the first `defaultDepth` levels. |
| `onExpandedChange` | `(expanded: Set<string>) => void` |  | Called with the new open branches, controlled or not. |
| `query` | `string` |  | Controlled search text. Leave out to let the viewer keep its own. |
| `defaultQuery` | `string` | `""` | Where the uncontrolled search starts. Default empty. |
| `onQueryChange` | `(query: string) => void` |  | Called with the new search text, controlled or not. |

Source: [`src/kiln/components/dev-tools/JSONViewer.tsx`](../../src/kiln/components/dev-tools/JSONViewer.tsx)

## Terminal

Scrollback with coloured output, a typed prompt with a blinking caret, and auto-scroll that lets go when you scroll up. A terminal: scrollback with coloured spans, a prompt with a blinking caret and a real input. It follows new output while you are at the bottom; scroll up and it stays put, with a button to jump back to the latest line.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Scrolling is the browser's own, and it stretches and springs back at the edge. Only the rows near the viewport are drawn. Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, no flashing
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter | Run the command |
| ↑ ↓ | Walk through earlier commands |
| Tab | Move to the jump button |

### `Terminal`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `lines` (required) | `TermLine[]` |  | The lines, in order. |
| `prompt` | `string` | `"$"` | Text before the cursor, e.g. `"$"`. |
| `typing` | `string` |  | Text being typed at the prompt right now (for scripted demos). |
| `onCommand` | `(cmd: string) => void` |  | Called when the person presses Enter on a command. |
| `title` | `string` |  | Its heading. |
| `height` | `number` | `340` | Height in pixels. |

Source: [`src/kiln/components/dev-tools/Terminal.tsx`](../../src/kiln/components/dev-tools/Terminal.tsx)

## Terminal script

A scripted session played in a terminal: commands typed at a human pace, output line by line, then a live prompt. Plays a scripted session in a Terminal: commands are typed key by key at a human pace, output prints line by line, and a `cd` can change the prompt. Click or press a key while it plays to skip to the end. Once it ends, the prompt can take real commands through `onCommand`. With reduced motion the whole session is shown at once. Calm does the same, since nothing may type on its own. Takes `accessibilityFeatures` (passed on to Terminal).

**How it works.** It waits until it is on screen before it starts.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, no flashing
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Any key or click | Skip the typing and show the whole session |
| Enter | Run a command once the script ends |

### `TerminalScript`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `steps` (required) | `TerminalStep[]` |  | The steps, in order. |
| `prompt` | `string` | `"$"` | Prompt before any step changes it. Default "$". |
| `speed` | `number` | `55` | Average ms per typed key; each key varies a little, like a person typing. Default 55. |
| `start` | `"mount" \| "view"` | `"view"` | When the script starts: as soon as it mounts, or when half of it is on screen. Default "view". |
| `onDone` | `() => void` |  | Called once when the last step has run. |
| `onCommand` | `(cmd: string) => string \| TerminalStep[] \| void` |  | After the script, the prompt is live. Return what to print for a command (a string, or steps that may change the prompt); return nothing to print nothing. Without it the prompt stays read-only. |
| `focusWhenDone` | `boolean` | `true` | With `onCommand`, put the cursor in the prompt when the script ends, so people can type at once. It never takes focus from another field, from a terminal that is off screen, or on touch screens (where it would open the keyboard). Default true. |

Source: [`src/kiln/components/dev-tools/TerminalScript.tsx`](../../src/kiln/components/dev-tools/TerminalScript.tsx)

## Log stream

A live tail with level filters that pauses under the pointer and renders only the rows in view. A live log. Filter by level; it follows the tail while you are at the bottom, holds still while the pointer is over it (new lines wait behind a "new" pill), and renders only the rows in view, so a hundred thousand lines cost the same as fifty.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Icons that change share one cell and cross-fade through a small blur. Scrolling is the browser's own, and it stretches and springs back at the edge. Only the rows near the viewport are drawn. Changes are spoken to screen readers through a live region. Dates and numbers are formatted by the browser's `Intl`.

**Supports**

- Every word can be changed or translated with `labels`
- Any `locale` for dates and numbers
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move between level filters, the log and the jump pill |
| ↑ ↓ Page Up Page Down | Scroll the log |

### `LogStream`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `entries` (required) | `LogEntry[]` |  | Every entry so far, oldest first. The component only renders the rows in view. |
| `title` | `string` |  | Its heading. |
| `height` | `number` | `360` | Height in pixels. |
| `rowHeight` | `number` | `26` | Height of one row, in pixels. |
| `locale` | `string` |  | BCP 47 locale for the level counts. Defaults to "en-US". |

Source: [`src/kiln/components/dev-tools/LogStream.tsx`](../../src/kiln/components/dev-tools/LogStream.tsx)
