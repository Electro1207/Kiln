# Primitives

The small pieces underneath everything else: the theme switch, colorways, scrolling, rules and images.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Theme toggle

Switches light and dark; the new theme spreads like ink from the button.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity.

**Supports**

- Every word can be changed or translated with `labels`
- Text and icons that follow its height (`scale`)
- Accessibility: reduced motion, calm
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Switch between light and dark |

Source: [`src/kiln/components/primitives/ThemeToggle.tsx`](../../src/kiln/components/primitives/ThemeToggle.tsx)

## Colorway picker

Swatches that recolour the page, or one part of it, the new colours spreading like ink from the swatch pressed. Swatches that recolour the page: each shows its colorway's ground as a ring around its accent, and picking one spreads the new colours like ink from it. Arrow keys move between them, as in any radio group. Works with the colorways given to ThemeProvider, or with your own list and handler. The ring around the chosen swatch takes the text colour, so it reads on any background.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity.

**Supports**

- Any size in pixels
- Every word can be changed or translated with `labels`
- Text and icons that follow its height (`scale`)
- Accessibility: high contrast, reduced motion, colour-safe
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ← → ↑ ↓ | Choose the previous or next colorway |
| Home or End | First or last colorway |

### `ColorwayPicker`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `colorways` | `ColorwayTheme[]` |  | The colorways to offer. Defaults to the ones passed to ThemeProvider. |
| `value` | `string` |  | Id of the chosen colorway. Defaults to ThemeProvider's colorway. |
| `onChange` | `(id: string, origin: HTMLElement) => void` |  | Called with the chosen id and the swatch pressed. Defaults to ThemeProvider's `setColorway`, which recolours the page. |
| `showLabel` | `boolean` | `true` | Show the label and the chosen colorway's name above the swatches. Default true. |
| `size` | `number` | `28` | Swatch size in px. Default 28. |

Source: [`src/kiln/components/primitives/ColorwayPicker.tsx`](../../src/kiln/components/primitives/ColorwayPicker.tsx)

## Colorway

One part of a page in its own colours: pass a ground, an ink and an accent, and every component inside follows. Colorways one part of a page in its own colours: pass a ground, an ink and an accent (or a whole colorway), and every Kiln component inside takes them, buttons and focus rings included, worked out so text stays readable. The box itself takes the ground and the ink. Nothing outside changes.

**How it works.** It derives every token from the colours you pass and sets them on its own box, so everything inside follows.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: high contrast
- Light and dark, and every colorway

### `Colorway`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | What goes inside. |
| `colors` | `ColorwayColors` |  | The colours, for whichever mode is showing. Pass `colorway` instead to give light and dark their own. |
| `colorway` | `ColorwayTheme` |  | A whole colorway, with light and dark colours (and a radius). Wins over `colors`. |
| `mode` | `"light" \| "dark"` |  | Force a mode for this part of the page. Default: the page's mode. |
| `as` | `"div" \| "section" \| "article" \| "aside" \| "header" \| "footer"` | `"div"` | Element to render. Default `div`. |
| `id` | `string` |  | Its id. |
| `aria-label` | `string` |  | Its name for screen readers. |
| `aria-labelledby` | `string` |  | Id of the heading that names this part of the page. |

Source: [`src/kiln/components/primitives/Colorway.tsx`](../../src/kiln/components/primitives/Colorway.tsx)

## Scroll area & scrollbar

An overlay scrollbar that fades in while you scroll, plus thin token-coloured native scrollbars everywhere. A scroll container with an overlay thumb in the macOS manner: it fades in while you scroll or hover, can be dragged, and never takes width from the content. The thumb moves through motion values, so scrolling never re-renders React.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: high contrast, reduced motion, calm
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Focus the area |
| ↑ ↓, Page Up, Page Down, Home, End | Scroll it |

### `ScrollArea`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `viewportClassName` | `string` |  | Classes for the scrolling viewport (padding, height...). |
| `visibility` | `"auto" \| "always"` | `"auto"` | "auto" shows the thumb while scrolling or hovering, "always" keeps it. |

Source: [`src/kiln/components/primitives/ScrollArea.tsx`](../../src/kiln/components/primitives/ScrollArea.tsx)

## Separator

A line between things, drawn in from the centre, with or without a label. A thin divider, optionally with a label in the middle. Other props go to the root.

**How it works.** It waits until it is on screen before it starts.

**Supports**

- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion
- Light and dark, and every colorway

### `Separator`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Which way it runs. |
| `label` | `ReactNode` |  | Text set in the middle of a horizontal separator ("or", a date). |
| `animated` | `boolean` | `true` | Draw in from the centre when it scrolls into view. |

Source: [`src/kiln/components/primitives/Separator.tsx`](../../src/kiln/components/primitives/Separator.tsx)

## Image

A picture that holds its space, shows a blurred preview, then fades in sharp. Reserves its space before the picture loads (no layout shift), shows a blurred thumbnail, then fades the sharp picture in over it.

**How it works.** The box holds the picture's shape from the start, so nothing moves when it arrives.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion
- Light and dark, and every colorway

### `AspectImage`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `src` (required) | `string` |  | Address of the file. |
| `alt` (required) | `string` |  | What the picture shows. |
| `ratio` | `number` | `16 / 9` | width / height, e.g. 16 / 9. |
| `placeholder` | `string` |  | A tiny version of the same picture (about 24px wide), shown blurred until the real one arrives. |
| `width` | `number` | `1200` | Width in pixels. |
| `height` | `number` |  | Height in pixels. |
| `rounded` | `boolean` | `true` | Rounds the corners like a card. |
| `caption` | `string` |  | Text under the picture. |

Source: [`src/kiln/components/primitives/AspectImage.tsx`](../../src/kiln/components/primitives/AspectImage.tsx)
