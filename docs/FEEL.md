# Feel

How Kiln components answer the hand, and the nine props that change it. They work on every component, they are all on by default, and each one is a word to switch off.

```tsx
<Button onClick={save}>Save</Button>                       // press, spinner, tick and pulse, all on
<Button pressFeedback={false} onClick={save}>Save</Button> // one thing off
<Table rubberBand={false} … />
<Card primaryColor="#0f766e">…</Card>                      // everything inside follows
<TextField scale="static" … />
```

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `pressFeedback` | `boolean \| number` | `true` (0.97) | Shrinks buttons while pressed, by pointer or keyboard. A number sets how far. |
| `successPulse` | `boolean` | `true` | A tick, one pulse and a ring on the button once its action has worked. |
| `iconBlur` | `boolean` | `true` | Icons that change cross-fade through a 4px blur. `false` keeps the fade. |
| `rubberBand` | `boolean \| number` | `true` (0.55) | Scroll areas and sliders stretch past their edge and spring back. A number sets the give. |
| `hitArea` | `boolean` | `true` | Small buttons answer in a 44px area on touch screens. |
| `quiet` | `boolean` | `false` | Filled controls inside turn neutral, so the one loud action elsewhere stands out. |
| `primaryColor` | CSS colour | the theme | Filled controls, links, rings and focus. The text on it turns black or white, whichever reads better. |
| `secondaryColor` | CSS colour | the theme | Neutral controls. |
| `scale` | `"dynamic" \| "static" \| number` | `"dynamic"` | Whether the inside follows the size of the box. |

## One part, or the whole page

The props are inherited CSS variables, so a component passes them on to whatever is inside it, and a nearer component can set them back.

```tsx
<Feel pressFeedback={false} scale="static">…</Feel>   // this part of the page
<FeelProvider rubberBand={false}>…</FeelProvider>     // the whole page, menus and dialogs included
```

## Success

Return a promise from `onClick` on `Button` or `IconButton` and there is nothing else to write. A spinner shows if it takes more than 150 ms, and a second press is ignored while it runs. When the promise resolves, the button ticks, pulses once and tells screen readers. A rejected promise, or one that resolves to `false`, shows no tick. If you hold the state yourself, use `loading` and `success`.

Turn it off (`successPulse={false}`) when the action closes the dialog or removes the row the button is in.

## Scaling

Nothing leaves its box, whatever size you make it. With `scale="dynamic"`, the default:

- **Controls** (buttons, fields, switches, badges, tabs) follow their height. Text grows a little slower than the box, as the built-in sizes do, and never past the edges. A button that is too narrow shrinks its words by a fifth at most, then cuts them short with dots.
- **Cards, charts, tables and page sections** keep the text size of the page, so two cards side by side always match. When their box gets narrow they rearrange: columns stack, rows wrap. Most of them measure their own box (CSS container queries), not the window, so a component in a sidebar lays itself out as it would on a phone.
- **Avatars, spinners, rings and dots** are sized with `size`.
- **A number**, such as `scale={1.25}`, enlarges any component whole. It is a multiplier, not pixels, and it is the most the component may grow: the layout rearranges first, and the growing stops where something would leave its box.

For a phone or tablet app, set control heights per screen (`className="h-14 md:h-11"`) and text and icons follow, or enlarge a whole screen with `<Feel scale={1.15}>`.

`scale="static"` leaves every size to you.

## Your own elements

- `className="k-scroll"` on any scroll area gives it the rubber band.
- `className="k-press"` inside a Kiln component makes an element press.
- `k-swap` with `data-on` on two children of one grid cell gives the icon cross-fade.
- `pulseSuccess(element)` plays the pulse. `useAction(handler)` gives any button the promise routine.
- `prefetchProps(key, load)` on a link starts loading on hover, focus or touch, and `prefetch(key, load)` on the click shares that request, so there is no skeleton to show.

## The rules behind it

1. Success shows on the control that was pressed, and only once the work is done.
2. A skeleton is for real loading. It stays unseen for its first 150 ms (`delay`), and never covers content you already have.
3. Icons that change cross-fade.
4. An edge resists. macOS and iOS do this themselves, so Kiln leaves them alone. For the page itself, add `k-scroll` to `<html>`. Leave it off if something inside your app root is `position: fixed`, because it would move too.
5. One loud thing per area. Mark the rest `quiet`.
6. Targets are big, near and still (Fitts).
7. Fewer choices at once (Hick). `ChipFilter` folds after 8 and `Suggestions` shows 5; both take `maxVisible`.
8. Something answers within 400 ms (Doherty). A press shows on the way down, not on release.
9. Nothing grows from zero. Entrances start at 0.97.
10. Everything you press gives a little.

With reduced motion on, the press, the pulse, the stretch and the blur are gone and the fades stay.
