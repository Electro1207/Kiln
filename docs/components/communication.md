# Communication

Talking to people: chat, comments, a feed and the composer.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Chat thread

Messages grouped by sender, a typing indicator, and a pill that takes you down to new messages. A conversation. Messages from one person run together in a group; new ones rise in from the composer. If you have scrolled up when something arrives, a pill offers to take you down to it instead of yanking the view.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Movement runs on Kiln's soft spring, using transform and opacity. Its loop runs on the compositor and stops while it is off screen. Scrolling is the browser's own, and it stretches and springs back at the edge. Changes are spoken to screen readers through a live region.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, no flashing, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter | Send |
| Tab | Move to the jump pill and Send |

### `ChatThread`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `messages` (required) | `ChatMessage[]` |  | The messages, oldest first. |
| `me` (required) | `string` |  | The author name that is "me": right-aligned, filled bubbles. |
| `typing` | `string \| null` |  | Name of whoever is typing right now, or null. |
| `value` | `string` |  | Controlled draft text. Leave out to let the box keep its own; it clears after a send. |
| `defaultValue` | `string` | `""` | Where the uncontrolled draft starts. Default empty. |
| `onChange` | `(text: string) => void` |  | Called with the new draft text, controlled or not. |
| `onSend` | `(text: string) => void` |  | Called with the message when it is sent. |
| `height` | `number` | `420` | Height of the scrolling area. Default 420px. |
| `placeholder` | `string` | `"Message"` | Shown while it is empty. |

Source: [`src/kiln/components/communication/ChatThread.tsx`](../../src/kiln/components/communication/ChatThread.tsx)

## Comment thread

Nested replies, reactions whose counts roll, and Edit or Delete on your own comments. A discussion with replies, reactions and an Edit / Delete menu on your own comments. Counts roll when they change; deleted comments fold away.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Parts that stop against an edge move on a spring with no overshoot.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move between reactions, Reply and menus |
| Enter or Space | Toggle a reaction or open a menu |
| Esc | Cancel an edit or reply |
| Ctrl or Cmd + Enter | Save an edit |

### `CommentThread`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `comments` | `Comment[]` |  | Controlled comments. Leave out to let the thread keep its own. |
| `defaultComments` | `Comment[]` |  | Where an uncontrolled thread starts. Default empty. |
| `onChange` | `(comments: Comment[]) => void` |  | Called with the new comments, controlled or not. |
| `me` (required) | `string` |  | The viewer's name: their comments get Edit and Delete. |
| `maxDepth` | `number` | `2` | How deep replies may nest. Default 2 (a comment and its replies). |

Source: [`src/kiln/components/communication/CommentThread.tsx`](../../src/kiln/components/communication/CommentThread.tsx)

## Comment feed

A thread of comments and events with a box to add one; new comments rise into place. A thread of comments mixed with system events, with a box to add a comment. Unlike Timeline, people's words sit in their own bubbles; a new comment rises into place at the end.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Movement runs on Kiln's soft spring, using transform and opacity.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Ctrl or Cmd + Enter | Send the comment |
| Tab | Move to the Comment button |

### `CommentFeed`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `entries` (required) | `FeedEntry[]` |  | Comments and events, in the order to show them. |
| `me` (required) | `{ name: string; avatar?: string }` |  | The current person, shown beside the composer. |
| `value` | `string` |  | Controlled draft text. Leave out to let the box keep its own; it clears after a send. |
| `defaultValue` | `string` | `""` | Where the uncontrolled draft starts. Default empty. |
| `onChange` | `(text: string) => void` |  | Called with the new draft text, controlled or not. |
| `onComment` (required) | `(text: string) => void` |  | Called with the text of a new comment. |

Source: [`src/kiln/components/communication/CommentFeed.tsx`](../../src/kiln/components/communication/CommentFeed.tsx)

## Message composer

Grows with the text, holds attachments, and its send button fills in when there is something to send.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Movement runs on Kiln's soft spring, using transform and opacity. Pointer and scroll movement goes through motion values, so following it causes no React render.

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
| Tab | Move to attach, remove and Send |

### `MessageComposer`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` | `string` |  | Controlled text. Leave out to let the composer keep its own; it clears after a send. |
| `defaultValue` | `string` | `""` | Where uncontrolled text starts. Default empty. |
| `onChange` | `(text: string) => void` |  | Called with the new text, controlled or not. |
| `onSend` (required) | `(text: string, attachments: Attachment[]) => void` |  | Called with the message when it is sent. |
| `placeholder` | `string` | `"Write a message"` | Shown while it is empty. |
| `maxRows` | `number` | `8` | How many lines it grows to before it scrolls. |
| `label` | `string` | `"Message"` | Visible label, and its name for screen readers. |

Source: [`src/kiln/components/communication/MessageComposer.tsx`](../../src/kiln/components/communication/MessageComposer.tsx)
