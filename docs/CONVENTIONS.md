# Kiln conventions

The bar is **production grade**: no visible quirk, overlap, flicker, jump or 1px misalignment, in either theme, at any width. Each rule below comes from a fault that was actually shipped and caught.

## Standing rules

1. **Designed, not defaulted.** No ornamental labels, stray hairlines, icon-in-tinted-square cards, gradient glows or grey-on-grey low-contrast text. Running text is full ink at 16px or more; muted is for secondary notes. Every screen should look decided in both themes.
2. **Media must be free to use.** Every picture, video and audio file is CC0, public domain, Unsplash Licence (picsum) or CC BY. CC BY media carries a full credit line (title, creator, licence, source link, and "modified: resized / greyscale / trimmed" when changed) in three places: next to the media, in the gallery footer, and in `CREDITS.md` at the project root.
3. **60fps in real use**, not only in the walkthrough. Record frame times in a real browser (Playwright plus Chrome DevTools CPU throttling) while wheel-scrolling each page and sweeping and dragging the pointer across every demo: zero long frames at 1x, and no runs of long frames during pointer-driven motion at 4x. Pointer-follow effects write motion values; never React state on every `pointermove`.
4. **Every link and button does something real; no placeholder targets.** Open a Dialog or Sheet, show a toast, change state, navigate within the gallery (`/<category>/<entry>`; old `#/<category>/<entry>` links still resolve), or link to a real external page with `target="_blank" rel="noreferrer"`.

## Motion

| Preset (`src/kiln/motion.ts`) | Use for |
| --- | --- |
| `springSoft` (= `spring`) | Almost everything: surfaces, panels, lists, entrances. The house feel. |
| `springFirm` | Anything that comes to rest against an edge or a target: switch thumbs, slider handles, sliding indicators and rings, drawers. Same feel, **zero overshoot**. |
| `springSnappy` | Tiny marks only: a tick, a chevron, an icon swap. Zero overshoot. |
| `springBouncy` | Deliberate rewards only (a rating star). Rare. |
| `fade` | Opacity-only changes. |

- **No overshoot against an edge.** A thumb that bounces off the end of its track, or a ring that overshoots its tile, is a bug.
- **State marks fade; they don't travel.** A radio dot, a checkbox fill or a selected tick fades (plus at most a tiny scale for a tick being drawn). Something that moves or scales inside its container reads as a wobble.
- **Swaps share one cell.** When an icon or a label swaps, both versions sit in the same grid cell (`grid [&>*]:[grid-area:1/1]`) and cross-fade. Never `AnimatePresence mode="popLayout"` inside a flex or grid that centres, because the incoming element lands in a second row for a few frames. The cell keeps the width of the larger version, so nothing reflows.
- **Only transform and opacity animate.** A small element's `width` is allowed when a shape must stay a pill (the switch thumb). Never animate `top`, `left`, `margin` or `padding`.
- **Nothing grows from zero.** Entrances start at `scale: 0.97` with a fade, never lower. Drawing a value (a bar, a progress fill) is not an entrance.
- **Icon swaps use `k-swap`**: opacity, 0.97 scale and a 4px blur over 180 ms. It is the one general exception to the no-blur rule, because it is one small element at a time.
- **Press feedback is not written per component.** `feel.tsx` presses every button inside a Kiln root; no `whileTap={{ scale }}`.
- `layoutId` elements with rounded corners set `borderRadius` in `style`, in px.

## Selection indicators: disappear and reappear

- **A selection or hover indicator never travels across other items.** That covers highlights, pills, rings, underlines, page markers, menu-row highlights and tab underlines. Every item owns its own indicator, and it fades out on the old item and in on the new one (`animate={{ opacity: on ? 1 : 0 }}` with `fade`, `initial={false}`, `pointer-events-none`). The user's call (2026-11-12): sliding indicators read as odd whether they pass behind or in front of their neighbours; disappear-and-reappear feels natural.
- The indicator sits under the item's content: give the content `relative z-[1]` and the indicator no z-index.
- When a fill's text colour flips (a dark fill with light text), switch the text colour part-way through the fade (`transition-[color] delay-[80ms] duration-0`) so no frame shows grey on grey.
- Things that **physically move** still travel: switch thumbs, slider handles, carousels, drawers, sheets, swipe-dismiss, drag and drop. A shared-element morph (a card opening into a detail view, the lightbox) is a morph, not an indicator, and keeps `layoutId`.

## Hover

- **Hover state belongs to a stable container**, never to children that have gaps between them or that move. Moving the pointer across a 2px gap between two cells, or across an element that is animating away from it, must not flip the state back and forth. Compute the hovered item from the pointer position over the container, or keep the last hovered item until the pointer leaves the container.
- A hover that moves things (fan-out, expand) must not move them out from under the pointer. The hover zone is the expanded area, set as padding on a stable parent.

- Anything hoverable must not move under the pointer when its own state changes; reserve the width of changing labels (stack all variants in one grid cell) so a centred row never shifts.

## Colour

- Colours come only from token utilities. Never use raw hex in components.
- **Filled controls** (primary buttons, checked checkboxes, switch tracks when on, selected filled chips, filled icon buttons) use `bg-btn-primary text-btn-primary-ink`. **Danger** fills use `bg-btn-danger text-btn-danger-ink`. **Neutral** fills use `bg-btn-secondary text-btn-secondary-ink`.
- `accent` is for text links, rings, focus, underlines, small dots and the chart's main series. It is not a large fill, because in dark mode it is pale.
- Things sitting on a demo well (`bg-raised`) use `bg-surface` so they stay visible. Never put a raised-on-raised tile.
- **A pill or thumb that rises out of a `bg-raised` track** (segmented controls, tab pills, billing toggles, a selected chip in a track) uses `bg-elevated`: white in light mode and a lifted grey in dark. `bg-surface` there looks sunken in dark mode.

## Copy

- Sample content is **fun and cult-classic**: Star Wars, The Lord of the Rings, Transformers, Back to the Future, Ghostbusters, The Matrix, Jurassic Park, Indiana Jones, Alien, Blade Runner and so on.
- The data shapes stay realistic: prices, dates, counts and statuses that add up.
- Quotes are real lines, kept short: one or two sentences each. A long speech or lyric gets a model's output stopped by its content filter.

## Performance: 60fps, no dropped frames

- Animate only `transform` and `opacity` on anything that runs often or in parallel. No `width`, `height`, `top`, `left`, `margin` or `padding` tweens, except a one-off height fold on a single element (accordion, alert dismiss) inside a contained section.
- **No `filter: blur()` in motion**, except on one small element at a time (a digit landing). Blur is repainted on every frame.
- No two animation engines driving one visual: don't animate `x` and `width` of the same thing together. Mixing Motion's JS path and the compositor desynchronises them and stutters, which is what the old switch did.
- Don't put `content-visibility: auto` on page sections: the estimated heights change as sections render, and the page jumps while scrolling.
- Check by recording every frame while each demo is exercised, at normal speed and at 4× CPU slowdown, and fix anything that drops a frame.

## Feel

`docs/FEEL.md` is the guide. Every component takes `FeelProps`: `useFeelProps` in its first line, `feel` passed to `useA11yProps`, `rootProps` (which carries a ref and a style) spread on the root and merged with the component's own through `joinRefs` and `{ ...rootProps.style, … }`. Every scroll area has `k-scroll`. Only controls pass a fit (`CONTROL_FIT`); cards and sections keep the page's text size.

**Nothing leaves its box.** Lay out by the component's own width: `@container` on the root and `@xl:` / `@2xl:` / `@4xl:` inside, never `sm:` / `md:` / `lg:` (those are for overlays, touch sizes and input text). Start a grid at `grid-cols-1`, let rows of buttons `flex-wrap`, and give text that sits beside something `min-w-0`. `tests/fit.spec.ts` resizes every preview and fails if anything pokes out.

Documentation is generated: write the JSDoc, then `npm run gen:docs`. Don't edit `docs/components/` or `src/gallery/docs/`.

## Accessibility

The system is in `src/kiln/a11y.tsx`; the guide is section 10 of `src/kiln/CLAUDE.md`. Rules every component follows:

1. **Two layers, union only.** The person's choices (AccessibilityMenu, system media queries) and the developer's (`accessibilityFeatures`, `AccessibilityScope`) merge by OR (`textScale` by max). A developer can add support and can never remove a person's choice.
2. **Components read features, never profiles.** Use `useA11yProps(accessibilityFeatures)` and spread `rootProps` on the root. Every component takes `accessibilityFeatures?: AccessibilityFeaturesProp`.
3. **CSS does the page-wide work.** Styling for a feature goes in the a11y section of `kiln.css`, keyed on `data-k-*`; don't re-implement it per component. Colours come from tokens (`--k-cvd-*` for colour-safe series).
4. **Works without a provider.** `useA11y()` falls back to system settings.
5. **Time limits honour `extendedTime`:** no auto-dismiss, timers x3, hold-to-confirm becomes press then confirm. Anything with an action never auto-dismisses.
6. **Self-moving things honour `calm`** (and `reduceMotion` for pointer-driven motion) and have a visible pause control that fades in on hover and focus-within, always visible under `calm` or `screenReaderHints` (WCAG 2.2.2). Nothing flashes more than 3 times a second (`noFlashing`).
7. **Never colour alone.** State is also shown by an icon, a word, a pattern or a shape. Charts switch to patterns and marker shapes under `colourSafe` and always have a summary and a data table for screen readers.
8. **Text sizes are rem.** No `text-[13px]`; write `text-[0.8125rem]`, so the text scale works. SVG font-size attributes are the exception.
9. **Focus is always visible.** `outline-none` needs a `focus-visible` replacement (ring or outline) in the same class string, unless a wrapper shows it with `focus-within`. Tailwind v4 trap: `outline-none` sets `--tw-outline-style: none`, and `outline` / `outline-2` only read that variable, so `outline-none focus-visible:outline-2` draws nothing. Add `focus-visible:outline-solid`, or use a `focus-visible:ring-*`. `npm run test:smoke` checks focus on every demo.
10. **Keyboard and announcements.** Every drag has a keyboard path; every moved or removed thing is announced with `announce()`; animated text is `aria-hidden` with the final text available once to screen readers.
11. **Every component has notes** in `src/gallery/a11y-meta/<pkg>.ts` for the gallery's accessibility view (features, pattern, keys, notes). A new component is not done until it supports the features above that apply to it and has this entry.

## Testing (mandatory before calling anything done)

Capture animations frame by frame with a controlled clock: in Playwright, remove `Element.prototype.animate` in an init script so Motion runs on its JS path, then step `requestAnimationFrame` with a fake clock and screenshot each step. Also capture the real-time end state, and a full-page phone screenshot at 390px.

For every animated interaction, look at the frames in **both themes**, and at 390px for anything that changes layout on phones. Check:

- overlaps, and anything passing under a neighbour;
- overshoot past a target;
- elements in the wrong row for a frame;
- text reflow or width jumps;
- flicker when hovering across gaps;
- 1px misalignment of icons against text.
