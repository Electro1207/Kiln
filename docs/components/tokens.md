# Tokens

The colours, type and springs every component is made from. Change them once and the whole library follows.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Motion presets

The springs every component shares, so the whole library moves with one voice. Forces the tier for everything inside ("auto", the default, detects it).

**How it works.** Parts that stop against an edge move on a spring with no overshoot.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion
- Light and dark, and every colorway

### `MotionTierProvider`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `tier` | `MotionTier \| "auto"` | `"auto"` | Forces full or lighter motion; `auto` decides by the device. |
| `children` | `ReactNode` |  | What goes inside. |

Source: [`src/kiln/motion.ts`](../../src/kiln/motion.ts)

## Feel

Nine props every component takes: press, success, icon blur, rubber band, hit area, quiet, two colours and scaling, each one word to switch off.

**How it works.** Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Text and icons that follow its height (`scale`)
- Accessibility: reduced motion, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Presses a button with the same shrink a pointer gives |

### `Feel`

Feel for a whole part of a page: `<Feel pressFeedback={false} scale="static">…</Feel>`.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `pressFeedback` | `boolean \| number` |  | Shrinks a little while pressed. `false` turns it off, a number sets how far (0.97 by default). |
| `successPulse` | `boolean` |  | Pulse and ring on the control itself once its action has succeeded. |
| `iconBlur` | `boolean` |  | Icons that change cross-fade through a small blur. `false` keeps the fade and drops the blur. |
| `rubberBand` | `boolean \| number` |  | Scroll areas and sliders stretch past their edge and spring back. A number sets the give (0.55 by default). |
| `hitArea` | `boolean` |  | Small controls answer in a 44px area on touch screens. |
| `quiet` | `boolean` |  | Steps back: filled controls inside turn neutral, so the one loud action elsewhere stands out. |
| `primaryColor` | `string` |  | Main colour: filled controls, links, rings and focus. Any CSS colour; the text on it is picked for contrast. |
| `secondaryColor` | `string` |  | Colour of neutral (secondary) controls. |
| `scale` | `FeelScale` |  | Whether what is inside grows and shrinks with the component's box. Default `dynamic`. |
| `children` (required) | `ReactNode` |  | What goes inside. |

### `FeelProvider`

Feel for the whole page, menus and dialogs included. Put it once, near the root.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `pressFeedback` | `boolean \| number` |  | Shrinks a little while pressed. `false` turns it off, a number sets how far (0.97 by default). |
| `successPulse` | `boolean` |  | Pulse and ring on the control itself once its action has succeeded. |
| `iconBlur` | `boolean` |  | Icons that change cross-fade through a small blur. `false` keeps the fade and drops the blur. |
| `rubberBand` | `boolean \| number` |  | Scroll areas and sliders stretch past their edge and spring back. A number sets the give (0.55 by default). |
| `hitArea` | `boolean` |  | Small controls answer in a 44px area on touch screens. |
| `quiet` | `boolean` |  | Steps back: filled controls inside turn neutral, so the one loud action elsewhere stands out. |
| `primaryColor` | `string` |  | Main colour: filled controls, links, rings and focus. Any CSS colour; the text on it is picked for contrast. |
| `secondaryColor` | `string` |  | Colour of neutral (secondary) controls. |
| `scale` | `FeelScale` |  | Whether what is inside grows and shrinks with the component's box. Default `dynamic`. |
| `children` (required) | `ReactNode` |  | What goes inside. |

Source: [`src/kiln/feel.tsx`](../../src/kiln/feel.tsx)
