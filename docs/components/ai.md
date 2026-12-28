# AI interfaces

Conversations with a model: prompts, streaming, reasoning, sources, tool calls and suggestions.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Conversation

Everything working together: empty state with starters, reasoning, a streamed answer, sources and actions. The composer for an assistant: grows with its text, carries attachments above it, picks a model, and turns Send into Stop while a reply streams. Enter sends, Shift+Enter starts a new line.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render. Icons that change share one cell and cross-fade through a small blur.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, no flashing, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter | Send the prompt |
| Shift + Enter | New line in the prompt |
| Tab | Move through message actions and sources |

### `PromptInput`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `string` |  | Controlled text. Leave out to let the composer keep its own; it clears after a send. |
| `defaultValue` | `string` | `""` | Where uncontrolled text starts. Default empty. |
| `onChange` | `(v: string) => void` |  | Called with the new text, controlled or not. |
| `onSubmit` (required) | `(v: string) => void` |  | Called with the text when it is sent. |
| `streaming` | `boolean` |  | While a reply is streaming the send button becomes Stop. |
| `onStop` | `() => void` |  | Called when Stop is pressed while an answer is streaming. |
| `models` | `PromptModel[]` |  | The models to choose from. |
| `model` | `string` |  | Controlled model id. Leave out to let the picker keep its own. |
| `defaultModel` | `string` |  | Where the uncontrolled model starts. Default the first of `models`. |
| `onModelChange` | `(id: string) => void` |  | Called with the id of the model picked. |
| `attachments` | `PromptAttachment[]` |  | Controlled attachments. Leave out to let the composer keep its own. |
| `defaultAttachments` | `PromptAttachment[]` |  | Where uncontrolled attachments start. Default none. |
| `onAttachmentsChange` | `(a: PromptAttachment[]) => void` |  | Called with the new list. The attach button shows when this, `attachments` or `defaultAttachments` is set. |
| `placeholder` | `string` |  | Shown while it is empty. |
| `tools` | `ReactNode` |  | Extra controls in the toolbar, left of the send button. |
| `maxRows` | `number` | `8` | How many lines it grows to before it scrolls. |

Source: [`src/kiln/components/ai/PromptInput.tsx`](../../src/kiln/components/ai/PromptInput.tsx)

## Prompt input

Grows with its text, carries attachments, picks a model, and turns Send into Stop. The composer for an assistant: grows with its text, carries attachments above it, picks a model, and turns Send into Stop while a reply streams. Enter sends, Shift+Enter starts a new line.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render. Icons that change share one cell and cross-fade through a small blur.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter | Send |
| Shift + Enter | New line |
| Tab | Attach, model menu, then Send or Stop |

### `PromptInput`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `string` |  | Controlled text. Leave out to let the composer keep its own; it clears after a send. |
| `defaultValue` | `string` | `""` | Where uncontrolled text starts. Default empty. |
| `onChange` | `(v: string) => void` |  | Called with the new text, controlled or not. |
| `onSubmit` (required) | `(v: string) => void` |  | Called with the text when it is sent. |
| `streaming` | `boolean` |  | While a reply is streaming the send button becomes Stop. |
| `onStop` | `() => void` |  | Called when Stop is pressed while an answer is streaming. |
| `models` | `PromptModel[]` |  | The models to choose from. |
| `model` | `string` |  | Controlled model id. Leave out to let the picker keep its own. |
| `defaultModel` | `string` |  | Where the uncontrolled model starts. Default the first of `models`. |
| `onModelChange` | `(id: string) => void` |  | Called with the id of the model picked. |
| `attachments` | `PromptAttachment[]` |  | Controlled attachments. Leave out to let the composer keep its own. |
| `defaultAttachments` | `PromptAttachment[]` |  | Where uncontrolled attachments start. Default none. |
| `onAttachmentsChange` | `(a: PromptAttachment[]) => void` |  | Called with the new list. The attach button shows when this, `attachments` or `defaultAttachments` is set. |
| `placeholder` | `string` |  | Shown while it is empty. |
| `tools` | `ReactNode` |  | Extra controls in the toolbar, left of the send button. |
| `maxRows` | `number` | `8` | How many lines it grows to before it scrolls. |

Source: [`src/kiln/components/ai/PromptInput.tsx`](../../src/kiln/components/ai/PromptInput.tsx)

## Streaming message

An answer that writes itself in token by token; earlier text never re-renders. Assistant text that writes itself in, the way a model streams tokens. Each new token fades in on the compositor; the text before it never re-renders, so long answers stay smooth. Paragraphs split on blank lines.

**How it works.** Changes are spoken to screen readers through a live region.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion
- Light and dark, and every colorway

### `StreamingText`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `text` (required) | `string` |  | The full answer. While `streaming`, it is revealed a token at a time. |
| `streaming` (required) | `boolean` |  | True while text is still arriving; shows the caret. |
| `rate` | `number` | `32` | Tokens per second. |
| `onDone` | `() => void` |  | Called once every token is on screen. |
| `stopped` | `boolean` |  | Stop revealing (the Stop button); the text shown so far stays. |

Source: [`src/kiln/components/ai/StreamingText.tsx`](../../src/kiln/components/ai/StreamingText.tsx)

## Reasoning

The model’s thinking behind one line: open while it works, folded when it’s done. The model's working, folded behind one line. While it thinks the line breathes and the panel is open; when it is done it reads "Thought for 6 seconds" and folds shut, one click from reopening.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Parts that stop against an edge move on a spring with no overshoot. Its loop runs on the compositor and stops while it is off screen.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Open or fold the thinking |

### `Reasoning`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `thinking` (required) | `boolean` |  | True while the model is still thinking. |
| `seconds` | `number` |  | Seconds it thought for, shown once it is done. Measured automatically when left out. |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `autoCollapse` | `boolean` | `true` | Open while thinking, then fold away when the answer starts. Default true. |
| `open` | `boolean` |  | Controlled open state. Leave out to let the panel keep its own, opening and folding with `thinking`. |
| `defaultOpen` | `boolean` |  | Whether the uncontrolled panel starts open. Default `thinking`. |
| `onOpenChange` | `(open: boolean) => void` |  | Called when the panel opens or folds, by a click or by `thinking` changing. |

Source: [`src/kiln/components/ai/Reasoning.tsx`](../../src/kiln/components/ai/Reasoning.tsx)

## Sources and citations

Inline citation chips with a hover card, and the list of everything it read.

**How it works.** Parts that stop against an edge move on a spring with no overshoot.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Focus a citation to show its source |
| Enter or Space | Open or close the list of sources |
| Esc | Dismiss the hover card |

### `Citation`

An inline citation chip, after the sentence it supports. Hover or focus shows the source.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `sources` (required) | `Source[]` |  | The sources to list, in the order they are numbered. |

### `Sources`

"Used 4 sources" under an answer; opens into the list.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `sources` (required) | `Source[]` |  | The sources to list, in the order they are numbered. |

Source: [`src/kiln/components/ai/Citation.tsx`](../../src/kiln/components/ai/Citation.tsx)

## Tool call

A tool the assistant wants to run, with its arguments, waiting for Approve or Deny. A tool the assistant wants to use, shown before it runs. Its arguments are laid out plainly; Approve or Deny decides. The status chip cross-fades and the result folds in below.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, colour-safe
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Show or hide the arguments |
| Tab | Move to Approve and Deny |

### `ToolCall`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `name` (required) | `string` |  | The tool's name, e.g. open_pod_bay_doors. |
| `summary` (required) | `string` |  | One line on what it will do, in plain words. |
| `args` (required) | `Record<string, string \| number \| boolean>` |  | The arguments the tool would run with, shown as names and values. |
| `state` (required) | `"pending" \| "running" \| "done" \| "denied"` |  | Where the call is: waiting for an answer, running, done or denied. |
| `result` | `ReactNode` |  | Shown once the tool has run or was denied. |
| `onApprove` | `() => void` |  | Called when the person allows the call. |
| `onDeny` | `() => void` |  | Called when the person refuses it. |

Source: [`src/kiln/components/ai/ToolCall.tsx`](../../src/kiln/components/ai/ToolCall.tsx)

## Suggestions

Prompt starters as chips; they scroll sideways on a phone. Prompt starters as chips. They wrap on wide screens and scroll sideways on a phone; picking one hands its prompt back.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move between suggestions |
| Enter or Space | Pick a suggestion |

### `Suggestions`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `Suggestion[]` |  | What to show, in order. |
| `onPick` (required) | `(prompt: string) => void` |  | Called with what was picked. |
| `maxVisible` | `number` | `5` | Most starters to offer at once; the rest are left out. Fewer choices are picked faster. Default 5. |

Source: [`src/kiln/components/ai/Suggestions.tsx`](../../src/kiln/components/ai/Suggestions.tsx)

## Message actions

Copy, rate up or down, and regenerate, under an answer. The row under an answer: copy, rate it up or down, or ask again. A rating fills its icon (a fade, not a jump) and the other one clears.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Movement runs on Kiln's soft spring, using transform and opacity. Icons that change share one cell and cross-fade through a small blur.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- Accessibility: calm, reduced motion, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move between Copy, rating and Regenerate |
| Enter or Space | Press the button |

### `MessageActions`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `text` (required) | `string` |  | The answer's plain text, for Copy. |
| `onRegenerate` | `() => void` |  | Called when a new answer is asked for. Leave out to hide the button. |
| `value` | `"up" \| "down" \| null` |  | Controlled rating, or `null` for none. Leave out to let the row keep its own. |
| `defaultValue` | `"up" \| "down" \| null` | `null` | Where the uncontrolled rating starts. Default none. |
| `onFeedback` | `(v: "up" \| "down" \| null) => void` |  | Called with the new rating, controlled or not. |

Source: [`src/kiln/components/ai/MessageActions.tsx`](../../src/kiln/components/ai/MessageActions.tsx)

## Model picker

Choose a model from a listbox with a description and speed and cost badges on every row. A model chooser: name, a line of description and speed and cost badges on every row. Listbox pattern with typeahead.

**How it works.** Its panel is drawn at the end of the page, so nothing clips it. It sits by its trigger, flips to stay on screen, and closes on Escape or a press outside. It keeps its own state when you leave the value out, and follows yours when you pass it. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- Accessibility: large targets, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ↓ ↑ Enter Space | Open the list from the button |
| ↓ ↑ Home End | Move through the models, skipping unavailable ones |
| Enter or Space | Choose the highlighted model |
| Type a letter | Jump to a model by name |
| Esc | Close and return focus to the button |

### `ModelPicker`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `models` (required) | `ModelOption[]` |  | The models to choose from. |
| `value` | `string \| null` |  | Controlled id of the chosen model (`null` for none). Leave out and use `defaultValue` to let it keep its own. |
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

Source: [`src/kiln/components/ai/ModelPicker.tsx`](../../src/kiln/components/ai/ModelPicker.tsx)

## Usage meter

Tokens or credits against a limit: a bar and figures, with warning and over states in words and icons. Tokens or credits used against a limit: a bar and the figures. It warns before the limit and says so again past it, in words and an icon as well as colour. Announced as a meter.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render. Dates and numbers are formatted by the browser's `Intl`.

**Supports**

- Three sizes: sm, md and lg
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: colour-safe, high contrast
- Light and dark, and every colorway

### `UsageMeter`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `label` (required) | `string` |  | What the meter is for, e.g. "Context window". |
| `used` (required) | `number` |  | Amount used, in `unit`. May pass `limit`; the bar stops full and the over state shows. |
| `limit` (required) | `number` |  | The most there is. |
| `unit` | `string` | `"tokens"` | What is counted. Default "tokens". |
| `warnAt` | `number` | `0.8` | Fraction used at which the warning shows. Default 0.8. |
| `format` | `(n: number) => string` | `defaultFormat` | Turns a number into text. Default is compact: 12.4K, 1.2M. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Bar thickness: sm 4px, md 8px, lg 12px. |
| `note` | `ReactNode` |  | A line under the meter, e.g. when it resets. |
| `action` | `ReactNode` |  | Shown beside the warning and over messages, e.g. an upgrade button. |

Source: [`src/kiln/components/ai/UsageMeter.tsx`](../../src/kiln/components/ai/UsageMeter.tsx)

## Voice input

A mic button with a live level meter, the recording and the words; it copes with a blocked microphone. A mic button with a live level meter. The bars are driven by motion values, so no React state changes while it listens. It copes with a blocked or missing microphone by saying so and leaving the rest of your form alone, and it hands you the recording and, where the browser can, the words.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Icons that change share one cell and cross-fade through a small blur. Changes are spoken to screen readers through a live region.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, no flashing, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Start or stop listening |

### `VoiceInput`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `listening` | `boolean` |  | Whether the microphone is on. Leave out to let it keep its own. |
| `defaultListening` | `boolean` | `false` | Whether it starts listening at once. |
| `onListeningChange` | `(listening: boolean) => void` |  | Called when listening starts or stops. |
| `onAudio` | `(audio: Blob) => void` |  | The recording as a Blob when listening stops. Recording only starts when this is given. |
| `onTranscript` | `(text: string, final: boolean) => void` |  | Words as they are recognised, where the browser has SpeechRecognition. `final` is false for a guess still changing. |
| `onError` | `(status: "denied" \| "unsupported" \| "error") => void` |  | The microphone could not start (blocked, missing or failed). The input stays usable. |
| `lang` | `string` |  | BCP 47 language for recognition. Default the page language. |
| `bars` | `number` | `18` | How many level bars to draw. Default 18. |
| `size` | `Size` | `"md"` | Button size. Default md. |
| `showStatus` | `boolean` | `true` | Show the status line under the button. Default true. |
| `disabled` | `boolean` |  | Dimmed, and can't be used. |

Source: [`src/kiln/components/ai/VoiceInput.tsx`](../../src/kiln/components/ai/VoiceInput.tsx)
