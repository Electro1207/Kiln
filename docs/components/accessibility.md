# Accessibility

Let people tune the page to themselves: a menu of profiles, a scope and a prop for developers, a skip link, hidden text and a live announcer.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Accessibility menu

Profiles and fine-tune switches that people set once; saved on the device and applied to the whole page. The person's accessibility settings: profiles to start from, and a switch for every feature. Saved on the device and applied to the whole page. Needs an AccessibilityProvider above it.

**How it works.** It is a real overlay: focus is kept inside and given back on close, the page behind stops scrolling, and Escape closes the top layer only. It keeps its own state when you leave the value out, and follows yours when you pass it. Icons that change share one cell and cross-fade through a small blur. Scrolling is the browser's own, and it stretches and springs back at the edge. Changes are spoken to screen readers through a live region.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: reduced motion, large targets, text size, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move between profiles, switches and Reset |
| Space or Enter | Turn a profile or switch on or off |
| ← → | Change the text size |
| Esc | Close and return focus to the button |

### `AccessibilityMenu`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `variant` | `"popover" \| "panel"` | `"popover"` | "popover": a button that opens the menu. "panel": the menu itself, in the page. Default popover. |
| `open` | `boolean` |  | Controlled open state (popover only). Leave out to let the menu keep its own. |
| `defaultOpen` | `boolean` |  | Whether the uncontrolled popover starts open. Default false. |
| `onOpenChange` | `(open: boolean) => void` |  | Called when the popover opens or closes. |
| `side` | `Side` | `"bottom"` | Which side of the trigger the popover opens on. |
| `align` | `Align` | `"end"` | Which edge it lines up with. |
| `profiles` | `A11yProfile[]` | `[...A11Y_PROFILES]` | Which profiles to offer. Default all. |
| `features` | `A11yFeatureKey[]` |  | Which fine-tune controls to offer. Default all (`textScale` is the text size control). |
| `showFeatures` | `boolean` | `true` | Show the fine-tune section. Default true. |
| `trigger` | `ReactNode` |  | Replace the trigger button. A button or any element that takes a ref; text gets wrapped in a Button. |
| `size` | `Size` | `"md"` | Size of the trigger and the buttons. Default md. |

Source: [`src/kiln/components/accessibility/AccessibilityMenu.tsx`](../../src/kiln/components/accessibility/AccessibilityMenu.tsx)

## Accessibility scope and prop

Turn features on for one subtree with AccessibilityScope, or for one component with accessibilityFeatures.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it.

**Supports**

- Controlled and uncontrolled use
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, calm, text size, large targets, strong focus, high contrast
- Light and dark, and every colorway

### `AccessibilityProvider`

Holds the person's accessibility choices, saves them on the device and applies them to the whole page. Also sets Motion's `reducedMotion`, so wrap it inside or instead of your own MotionConfig.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `value` | `A11ySettings` |  | Controlled settings. Leave out to let the provider keep (and save) them. |
| `defaultValue` | `A11ySettings` |  | Settings before the person picks any. Default: what was saved, else nothing. |
| `onChange` | `(s: A11ySettings) => void` |  | Called on every change, controlled or not. |
| `respectSystem` | `boolean` | `true` | Read prefers-reduced-motion, prefers-contrast: more and forced-colors. Default true. |
| `storageKey` | `string \| false` | `"kiln-a11y"` | localStorage key, or false to not persist. Default "kiln-a11y". |

### `AccessibilityScope`

Turns accessibility features on for everything inside it, whatever the page's own settings are. It adds to them; it never switches off what a person chose. Without a local text size it adds no box of its own (`display: contents`).

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `features` (required) | `AccessibilityFeaturesProp` |  | What to turn on inside: "all", "none", a profile, several profiles, or single features. |
| `children` (required) | `ReactNode` |  | What goes inside. |

Source: [`src/kiln/a11y.tsx`](../../src/kiln/a11y.tsx)

## Skip link

Hidden until a keyboard user reaches it, then it fades in and jumps past the navigation. The first thing a keyboard user can reach: it jumps past the navigation to the main content. Hidden until focused, then it fades in at the top left. Put it first in the page.

**How it works.** It sits off screen until it has keyboard focus, then moves focus to the main content.

**Supports**

- Every word can be changed or translated with `labels`
- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | The first stop on the page; the link fades in |
| Enter | Move focus to the main content |

### `SkipLink`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `href` | `string` | `"#main"` | The id of the main region, as a hash. Default "#main". |

Source: [`src/kiln/components/accessibility/SkipLink.tsx`](../../src/kiln/components/accessibility/SkipLink.tsx)

## Visually hidden

Text for screen readers that the screen does not show, optionally revealed on focus. Content that screen readers read and the screen does not show.

**How it works.** It is clipped to one pixel: out of sight, still in the accessibility tree.

**Supports**

- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: screen-reader hints
- Light and dark, and every colorway

### `VisuallyHidden`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `as` | `ElementType` | `"span"` | The element to render. Default "span". |
| `focusable` | `boolean` |  | Show it while it or something inside it has focus (a skip link, a shortcut hint). |

Source: [`src/kiln/components/accessibility/VisuallyHidden.tsx`](../../src/kiln/components/accessibility/VisuallyHidden.tsx)

## Live announcer

Tell screen readers something without moving focus: polite or assertive, repeats are read again.

**How it works.** Changes are spoken to screen readers through a live region.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: screen-reader hints
- Light and dark, and every colorway

Source: [`src/kiln/components/accessibility/announce.ts`](../../src/kiln/components/accessibility/announce.ts)
