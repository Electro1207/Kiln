# Notices

Telling people what happened: toasts, alerts, banners, field messages, undo and notifications.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Toast

Notifications that stack like iOS: hover to fan out, swipe to dismiss, timers pause while you read. Holds the toast stack, bottom-right (bottom-centre on phones). The newest is in front and two older ones peek behind it. Hovering anywhere over the stack fans it out; leaving folds it back. Timers pause while it is open or the tab is hidden. Swipe a toast to the right to dismiss it.

**How it works.** It is a real overlay: focus is kept inside and given back on close, the page behind stops scrolling, and Escape closes the top layer only. Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render. Dragging past the end meets resistance, then springs back. Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: extended time, calm, reduced motion
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move to a toast's action or close button |
| Esc | Close the focused toast |

### `ToastProvider`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |

Source: [`src/kiln/components/notices/Toast.tsx`](../../src/kiln/components/notices/Toast.tsx)

## Alert

A calm inline card; the tone lives in the icon. Dismissing it folds the space shut without a jump. An inline message about the page or a task. A calm card: the tone lives in the icon, the words carry the message. Dismissing it fades the content, then folds the space shut.

**How it works.** Parts that stop against an edge move on a spring with no overshoot.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: large targets
- Light and dark, and every colorway

### `Alert`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `tone` | `"info" \| "success" \| "warning" \| "error"` | `"info"` | Which meaning its colour carries. |
| `title` (required) | `ReactNode` |  | Its heading. |
| `children` | `ReactNode` |  | What goes inside. |
| `action` | `ReactNode` |  | Buttons or links under the text. |
| `dismissible` | `boolean` |  | Show a close button; the alert folds shut and then calls onDismiss. |
| `onDismiss` | `() => void` |  | Called when it is dismissed. Leave out for no close button. |
| `surface` | `"surface" \| "raised"` | `"surface"` | "raised" when the alert sits on a white surface rather than on the page ground. |
| `spaceAfter` | `number` | `0` | Space below the alert, in px. It folds away with the alert, so a stack of alerts closes up without a jump. Use this instead of a gap on the parent. |
| `icon` | `ReactNode` |  | Replaces the tone icon for this alert. `null` hides it. |

Source: [`src/kiln/components/notices/Alert.tsx`](../../src/kiln/components/notices/Alert.tsx)

## Banner

A full-width announcement for the top of an app that slides down into the space it opens. A full-width announcement for the top of an app. It sits in the flow: the space opens as the bar slides down into it, and closes the same way, so the page below moves once and smoothly.

**How it works.** Parts that stop against an edge move on a spring with no overshoot.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: large targets, extended time
- Light and dark, and every colorway

### `Banner`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `open` (required) | `boolean` |  | Whether it is open. |
| `onDismiss` | `() => void` |  | Called when it is dismissed. Leave out for no close button. |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `action` | `ReactNode` |  | A link or small button at the end of the line. |
| `tone` | `"inverse" \| "brand" \| "neutral"` | `"inverse"` | "inverse" is ink on the page; "brand" uses the primary button fill. |

Source: [`src/kiln/components/notices/Banner.tsx`](../../src/kiln/components/notices/Banner.tsx)

## Field message

The hint or error under a field; it slides in and the space opens smoothly. The line under a form field: a hint, an error or a confirmation.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Changes are spoken to screen readers through a live region.

**Supports**

- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, colour-safe
- Light and dark, and every colorway

### `FieldMessage`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `id` | `string` |  | Tie it to its field with aria-describedby={id}. |
| `tone` | `"error" \| "success" \| "hint"` | `"hint"` | Which meaning its colour carries. |
| `children` | `ReactNode` |  | Nothing renders when empty; changes slide in, and the space opens and closes smoothly. |

Source: [`src/kiln/components/notices/FieldMessage.tsx`](../../src/kiln/components/notices/FieldMessage.tsx)

## Undo bar

“Removed X · Undo” with a ring counting down; it pauses while you hover. "Deleted X · Undo", in the flow of the page. A ring counts down the time left and pauses while the pointer is on the bar or focus is inside it. It opens and closes its own space smoothly.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render. Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: extended time
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move to Undo; the countdown pauses while focus is on the bar |

### `UndoBar`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `item` (required) | `UndoItem \| null` |  | The last thing removed, or null when there is nothing to undo. |
| `onUndo` (required) | `(id: string) => void` |  | Called with the id of what to bring back. |
| `onCommit` (required) | `(id: string) => void` |  | The window closed without an undo: make the removal permanent. |
| `duration` | `number` | `6000` | ms to change your mind. Default 6000; three times that under `extendedTime`. |

Source: [`src/kiln/components/notices/UndoBar.tsx`](../../src/kiln/components/notices/UndoBar.tsx)

## Notification bell

An unread count that rolls and bumps; the bell rings once when it goes up. A bell with an unread count. When the count goes up the bell rings once and the number rolls.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Every native attribute of its element
- Text and icons that follow its height (`scale`)
- Accessibility: calm, reduced motion, no flashing
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Press the bell |

### `NotificationBell`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `count` (required) | `number` |  | How many are unread. |
| `max` | `number` | `99` | Counts above this show as "99+". |

Source: [`src/kiln/components/notices/NotificationBell.tsx`](../../src/kiln/components/notices/NotificationBell.tsx)

## Notification center

A bell that opens an inbox with All, Unread and Mentions; opened notices fade to read. A bell that opens an inbox: All, Unread and Mentions. Opening a notice marks it read, so its dot and weight fade; under Unread it then folds away.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Open the inbox or a notice |
| ← → | Move between All, Unread and Mentions |
| Esc | Close and return to the bell |

### `NotificationCenter`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `Notice[]` |  | What to show, in order. |
| `onItemsChange` (required) | `(items: Notice[]) => void` |  | Called with the whole list when something is read or removed. |
| `onOpen` | `(n: Notice) => void` |  | Called when a notice is opened (it is marked read first). |
| `side` | `"bottom" \| "top"` | `"bottom"` | Which side it opens on. |
| `align` | `"start" \| "center" \| "end"` | `"end"` | Which edge it lines up with. |

Source: [`src/kiln/components/notices/NotificationCenter.tsx`](../../src/kiln/components/notices/NotificationCenter.tsx)

## Cookie consent

A corner card with equal Accept and Reject; Choose opens the categories in place. A consent card in the bottom corner. Equal weight for Accept and Reject; "Choose" opens the categories in place, the card growing upwards.

**How it works.** It is a real overlay: focus is kept inside and given back on close, the page behind stops scrolling, and Escape closes the top layer only. It keeps its own state when you leave the value out, and follows yours when you pass it. Parts that stop against an edge move on a spring with no overshoot.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, strong focus, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move through Accept, Reject, Choose and the policy link |
| Space | Switch a category on or off |

### `CookieConsent`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `open` | `boolean` |  | Controlled visibility. Leave out to let the card show itself and hide after a decision. |
| `defaultOpen` | `boolean` | `true` | Whether the uncontrolled card starts visible. Default true. |
| `onOpenChange` | `(open: boolean) => void` |  | Called when the card wants to hide, which is after a decision. |
| `categories` (required) | `ConsentCategory[]` |  | The kinds of cookies people can choose between. |
| `value` | `ConsentChoice` |  | Controlled category choices. Leave out to let the card keep its own. |
| `defaultValue` | `ConsentChoice` |  | Where the uncontrolled choices start. Default only the required categories on. |
| `onChange` | `(choice: ConsentChoice) => void` |  | Called when a category is switched, controlled or not. |
| `onDecide` (required) | `(choice: ConsentChoice) => void` |  | Called with the choice made. |
| `title` | `ReactNode` |  | Its heading. |
| `children` | `ReactNode` |  | What goes inside. |
| `policy` | `ReactNode` |  | A link to the full policy. |

Source: [`src/kiln/components/notices/CookieConsent.tsx`](../../src/kiln/components/notices/CookieConsent.tsx)

## Session timeout

Warns before a session ends with a live countdown, Stay signed in and Sign out; it speaks at 60 and 10 seconds. Warns a person before their session ends. It opens inside the warning window with a live countdown, "Stay signed in" and "Sign out", and tells screen readers at 60 and 10 seconds.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: extended time, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move between Stay signed in and Sign out; focus stays inside |
| Enter or Space | Press the focused button |

### `SessionTimeout`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `expiresAt` (required) | `Date \| number` |  | When the session ends: a Date or a timestamp in ms. Push it forward in `onStay` to keep the person signed in. |
| `warnBefore` | `number` | `120` | Seconds before `expiresAt` that the warning opens. Default 120; three times that under `extendedTime`. |
| `open` | `boolean` |  | Force the dialog open or closed. Leave out and it opens by itself inside the warning window. |
| `onStay` (required) | `() => void` |  | "Stay signed in" was pressed. Extend `expiresAt` here. |
| `onSignOut` (required) | `() => void` |  | "Sign out" was pressed, or the time ran out and `onExpire` was not given. |
| `onExpire` | `() => void` |  | The time ran out. Fires once per `expiresAt`. Defaults to `onSignOut`. |

Source: [`src/kiln/components/notices/SessionTimeout.tsx`](../../src/kiln/components/notices/SessionTimeout.tsx)

## Connection status

A small pill slides in from the top when the connection drops and says Back online when it returns. A small pill that slides in from the top when the connection drops, and turns into "Back online" for a moment before it fades away. Screen readers get a polite announcement.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Every native attribute of its element
- Text and icons that follow its height (`scale`)
- Accessibility: reduced motion, extended time
- Light and dark, and every colorway

### `ConnectionStatus`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `status` | `"online" \| "offline"` |  | Force the state (to drive it from your own socket or a fetch). Leave out to follow the browser's online and offline events. |
| `onStatusChange` | `(status: ConnectionState) => void` |  | Called whenever the state changes, from the browser or from `status`. |
| `recoveredFor` | `number` | `2400` | How long "Back online" stays, in ms. Default 2400; three times longer under `extendedTime`. |
| `position` | `"fixed" \| "absolute"` | `"fixed"` | "fixed" pins it to the top of the window; "absolute" to the top of the nearest positioned parent. Default fixed. |

Source: [`src/kiln/components/notices/ConnectionStatus.tsx`](../../src/kiln/components/notices/ConnectionStatus.tsx)
