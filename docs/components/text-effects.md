# Text effects

Words that arrive, type, rotate and decode, with nothing reflowing around them.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Text animate

Headlines that arrive word by word or letter by letter as they come into view. A line of text that arrives word by word or letter by letter when it comes into view. Each piece is a Web Animation, so even a long headline animates on the compositor and never competes with scrolling. Words never break apart, and screen readers get the plain text.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. It waits until it is on screen before it starts.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion
- Light and dark, and every colorway

### `TextAnimate`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `text` (required) | `string` |  | The text to show. |
| `by` | `"word" \| "char"` | `"word"` | Animate each word or each letter. |
| `preset` | `"fade-up" \| "rise" \| "fade"` | `"fade-up"` | fade-up: rise 0.4em while fading in · rise: slide up from behind a line mask · fade: opacity only. |
| `as` | `ElementType` | `"p"` | The element to render. |
| `stagger` | `number` |  | Seconds between units. Default 0.06 for words, 0.022 for letters. |
| `delay` | `number` | `0` | How long it waits first. |
| `repeat` | `boolean` |  | Play again every time it re-enters the screen. |

Source: [`src/kiln/components/text-effects/TextAnimate.tsx`](../../src/kiln/components/text-effects/TextAnimate.tsx)

## Typewriter

Phrases typed and deleted in turn, with a real caret that blinks only when idle. Types phrases out and deletes them again, with a real blinking caret that stays solid while it is typing. Under reduced motion it shows the first phrase, still.

**How it works.** Its loop runs on the compositor and stops while it is off screen.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, calm
- Light and dark, and every colorway

### `Typewriter`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `phrases` (required) | `string[]` |  | Phrases typed one after another, then deleted, in a loop. |
| `speed` | `number` | `55` | ms per typed character. |
| `deleteSpeed` | `number` | `28` | ms per deleted character. |
| `hold` | `number` | `1600` | ms the full phrase stays before deleting. |
| `caretClassName` | `string` |  | Classes for the caret. |

Source: [`src/kiln/components/text-effects/Typewriter.tsx`](../../src/kiln/components/text-effects/Typewriter.tsx)

## Word rotate

One word swapping in place; the cell is as wide as the longest, so nothing reflows. One word that swaps for the next in place. Every word is laid out in the same cell, so the cell is as wide as the longest and the line never reflows. The cell has room above and below the line, so marks over and under letters (Devanagari, Kannada, Thai, Vietnamese) are never clipped.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, calm
- Light and dark, and every colorway

### `WordRotate`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `words` (required) | `string[]` |  | The words to show in turn. |
| `interval` | `number` | `2200` | ms each word stays. |
| `align` | `"start" \| "center" \| "end"` | `"start"` | Which edge it lines up with. |

Source: [`src/kiln/components/text-effects/WordRotate.tsx`](../../src/kiln/components/text-effects/WordRotate.tsx)

## Scramble text

A Matrix-style decode on view or hover, letter cells fixed so the line never shifts. Text that decodes itself, Matrix-style: letters flicker through random glyphs and lock in from left to right. Each letter has its own cell sized by the real letter, so nothing on the line moves while it scrambles.

**How it works.** It waits until it is on screen before it starts.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, no flashing
- Light and dark, and every colorway

### `ScrambleText`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `text` (required) | `string` |  | The text to show. |
| `code` | `boolean` |  | Code-like text (a key, a hash, a call sign) is set in the mono face; anything else stays in the house face. |
| `trigger` | `"view" \| "hover" \| "both"` | `"both"` | When to decode: on entering the screen, on hover, or both. |
| `duration` | `number` | `900` | ms for the whole decode. |

Source: [`src/kiln/components/text-effects/ScrambleText.tsx`](../../src/kiln/components/text-effects/ScrambleText.tsx)

## Scroll words

A paragraph that lights up word by word as you scroll, as if read aloud. Nothing moves, so nothing reflows. A paragraph that lights up word by word as it is scrolled, as if someone were reading it to you. Each word's opacity reads one shared scroll value, so it costs no React renders, and the words never move, so nothing reflows. Screen readers get the plain sentence; with reduced motion it is fully lit.

**How it works.** Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion
- Light and dark, and every colorway

### `ScrollWords`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `text` (required) | `string` |  | The text to show. |
| `as` | `ElementType` | `"p"` | Element to render. Default `p`. |
| `dim` | `number` | `0.2` | Opacity of a word not yet reached, 0 to 1. Default 0.2. |
| `line` | `number` | `0.55` | Where the reading line sits, as a fraction of the screen height from the top. A word is fully lit once the text has scrolled that far. Default 0.55. |
| `container` | `RefObject<HTMLElement \| null>` |  | The scrolling element, when it isn't the page. |

Source: [`src/kiln/components/text-effects/ScrollWords.tsx`](../../src/kiln/components/text-effects/ScrollWords.tsx)
