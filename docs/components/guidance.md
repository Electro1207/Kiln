# Guidance

Showing people around: tours, onboarding and the shortcut sheet.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Product tour

Coach marks: a hairline spotlight dims the page around one feature and eases onto the next, following it as the page scrolls. Coach marks. The page is dimmed by a hairline spotlight round the part being explained (the scrim is the spotlight's own huge shadow). Between parts the spotlight and the card do not travel by animating their own position: what is drawn is the live position of the part plus a "glide" offset that eases to nothing, so a scroll moves the spotlight with no lag and a step eases it onto the next part. Everything is written to `transform` (and the card's `opacity`); layout is read only on a step, a resize or a scroll, never in a frame loop. Esc or Skip leaves at any time; arrows step.

**How it works.** It is a real overlay: focus is kept inside and given back on close, the page behind stops scrolling, and Escape closes the top layer only. Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render. Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, extended time
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| → | Next step |
| ← | Previous step |
| Esc | Leave the tour |

### `ProductTour`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `steps` (required) | `TourStep[]` |  | The steps, in order. |
| `open` (required) | `boolean` |  | Whether it is open. |
| `onOpenChange` (required) | `(open: boolean) => void` |  | Called when it opens or closes. |
| `onFinish` | `() => void` |  | Called after the last step's Done. |

Source: [`src/kiln/components/guidance/ProductTour.tsx`](../../src/kiln/components/guidance/ProductTour.tsx)

## Onboarding wizard

Steps that check themselves, Back that keeps your answers, and a summary with links back. A short multi-step setup. Each step checks itself before moving on, Back keeps what was entered, and the last screen sums everything up with links back to each step. Steps slide in from the side you are heading to.

**How it works.** Parts that stop against an edge move on a spring with no overshoot.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: reduced motion, calm, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter | Continue, or Finish on the summary |
| Tab | Move through the step's fields and the Back and Continue buttons |

### `OnboardingWizard`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `steps` (required) | `WizardStep<V>[]` |  | The steps, in order. |
| `initial` (required) | `V` |  | The answers it starts with. |
| `summary` (required) | `(values: V, goTo: (i: number) => void) => ReactNode` |  | The last screen: everything entered, with links back to each step. |
| `onFinish` (required) | `(values: V) => Promise<void> \| void` |  | Called with all the answers. Return a promise and the button waits for it. |
| `finishLabel` | `string` | `"Finish"` | Text of the last button. |

Source: [`src/kiln/components/guidance/OnboardingWizard.tsx`](../../src/kiln/components/guidance/OnboardingWizard.tsx)

## Keyboard shortcuts

Press ? for a filterable, grouped list of every shortcut. The list of keyboard shortcuts, in groups, with a filter. "?" opens it.

**How it works.** Scrolling is the browser's own, and it stretches and springs back at the edge. Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: screen-reader hints, reduced motion
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ? | Open the list from anywhere outside a text field |
| Type | Filter the list; focus starts in the filter |
| Esc | Close |

### `KeyboardShortcutsSheet`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `groups` (required) | `ShortcutGroup[]` |  | The groups, in order, each with its own items. |
| `open` (required) | `boolean` |  | Whether it is open. |
| `onOpenChange` (required) | `(open: boolean) => void` |  | Called when it opens or closes. |
| `listen` | `boolean` | `true` | Open on "?" anywhere outside a text field. Default true. |
| `title` | `string` | `"Keyboard shortcuts"` | Its heading. |

Source: [`src/kiln/components/guidance/KeyboardShortcutsSheet.tsx`](../../src/kiln/components/guidance/KeyboardShortcutsSheet.tsx)
