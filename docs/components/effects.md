# Effects

Loops and pointer effects that hum on the compositor: docks, beams, orbits, lists, parallax and scroll stories.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Reveal

Wraps anything and lets it rise into place, with a fade, the first time it scrolls into view. Stagger siblings with delay. Wraps anything and lets it rise into place, with a fade, the first time it scrolls into view. It runs as one Web Animation of transform and opacity, so it stays on the compositor however many are on the page. With reduced motion the content is simply there.

**How it works.** It waits until it is on screen before it starts.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion
- Light and dark, and every colorway

### `Reveal`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `as` | `ElementType` | `"div"` | Element to render. Default `div`. |
| `from` | `"bottom" \| "top" \| "left" \| "right"` | `"bottom"` | Where it comes from: it rises from below by default. |
| `distance` | `number` | `24` | How far it travels, in px. |
| `delay` | `number` | `0` | Seconds before it starts. Give siblings 0.06 to 0.09 more each to stagger them. |
| `repeat` | `boolean` |  | Play again every time it re-enters the screen. |

Source: [`src/kiln/components/effects/Reveal.tsx`](../../src/kiln/components/effects/Reveal.tsx)

## Dock

macOS magnification by transform only: icons swell, neighbours part, the bar widens. A macOS-style dock. Icons swell as the pointer nears and their neighbours slide apart to make room; the bar widens to fit. Everything moves by transform only, and labels appear above the icon under the pointer or focus.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Any size in pixels
- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move to the next icon |
| Enter or Space | Open the icon |

### `Dock`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `DockItem[]` |  | What to show, in order. |
| `size` | `number` | `44` | Icon tile size at rest, px. |
| `magnify` | `number` | `1.6` | Scale of the icon right under the pointer. |
| `reach` | `number` | `140` | How far the swell reaches either side of the pointer, px. |

Source: [`src/kiln/components/effects/Dock.tsx`](../../src/kiln/components/effects/Dock.tsx)

## Animated beam

Curved connectors with a light travelling along them, drawn as a moving dash. A curved connector between two elements, with a short light travelling along it. The light is a dash moved along the path, so there is no gradient, and it pauses while the diagram is off-screen.

**How it works.** Its loop runs on the compositor and stops while it is off screen.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, calm
- Light and dark, and every colorway

### `AnimatedBeam`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `container` (required) | `RefObject<HTMLElement \| null>` |  | The positioned element the beam is drawn inside (usually the diagram's root). |
| `from` (required) | `RefObject<HTMLElement \| null>` |  | Ref of the element the line starts at. |
| `to` (required) | `RefObject<HTMLElement \| null>` |  | Ref of the element it ends at. |
| `curvature` | `number` | `0` | How far the curve bows, px. Negative bows the other way. |
| `reverse` | `boolean` |  | Run the pulse from `to` towards `from`. |
| `duration` | `number` | `2600` | ms for one pulse to travel the path. |
| `delay` | `number` | `0` | ms before the first pulse. |

Source: [`src/kiln/components/effects/AnimatedBeam.tsx`](../../src/kiln/components/effects/AnimatedBeam.tsx)

## Orbiting circles

Icons circling a centre on the compositor, upright the whole way round. Items circling a centre. Each lap is one compositor animation per item, so the orbit costs nothing on the main thread; items stay upright, sit still under reduced motion and stop while off-screen. Place inside a relative container and put the centrepiece in its middle.

**How it works.** Its loop runs on the compositor and stops while it is off screen.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, calm
- Light and dark, and every colorway

### `OrbitingCircles`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `radius` (required) | `number` |  | Distance from the centre, px. |
| `duration` | `number` | `24` | Seconds for one lap. |
| `reverse` | `boolean` |  | Circles anticlockwise. |
| `itemSize` | `number` | `40` | Size of each orbiting item, px. |
| `path` | `boolean` | `true` | Draw the orbit's ring. |

Source: [`src/kiln/components/effects/OrbitingCircles.tsx`](../../src/kiln/components/effects/OrbitingCircles.tsx)

## Animated list

Items landing one at a time at the top of a stack, like notifications. Items arriving one at a time at the top of a stack, like notifications landing; the rest slide down to make room. It loops through `items` while on screen.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Changes are spoken to screen readers through a live region.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, calm
- Light and dark, and every colorway

### `AnimatedList`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `T[]` |  | What to show, in order. |
| `render` (required) | `(item: T) => ReactNode` |  | Draws one item. |
| `interval` | `number` | `1800` | ms between arrivals. |
| `visible` | `number` | `4` | How many stay in view; the oldest leaves when a new one lands. |

Source: [`src/kiln/components/effects/AnimatedList.tsx`](../../src/kiln/components/effects/AnimatedList.tsx)

## Border beam

A short bright segment running round a card’s border, following its radius exactly. A short bright segment running round a card's border. It is a dash moving along the card's own outline (no conic gradient), it follows the radius exactly, and it pauses off-screen.

**How it works.** Its loop runs on the compositor and stops while it is off screen.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, calm
- Light and dark, and every colorway

### `BorderBeam`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `radius` | `number` | `16` | Corner radius of the card, px; the beam follows it exactly. |
| `duration` | `number` | `7` | Seconds for one lap. |
| `length` | `number` | `0.12` | Share of the perimeter the bright segment covers, 0..1. |
| `twin` | `boolean` | `true` | Two segments on opposite sides. |

Source: [`src/kiln/components/effects/BorderBeam.tsx`](../../src/kiln/components/effects/BorderBeam.tsx)

## Sticky scroll reveal

Words scroll past a picture that stays pinned and cross-fades with each step. Scroll-linked, so nothing re-renders per frame. Words scroll past a visual that stays put. The scroll position becomes one motion value, `s`, where each whole number is a step centred in view; the text and the pinned layers read it directly, so scrolling never re-renders React. Only the step counter changes state, once per step. On a phone the visual pins above the text instead of beside it.

**How it works.** Pointer and scroll movement goes through motion values, so following it causes no React render. Scrolling is the browser's own, and it stretches and springs back at the edge. Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: reduced motion
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Focus the scrolling story |
| ↑ ↓ | Scroll through the steps |

### `StickyScrollReveal`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `steps` (required) | `RevealStep[]` |  | The steps, in order. |
| `height` | `number` | `480` | Height of the scrolling area, px. |

Source: [`src/kiln/components/effects/StickyScrollReveal.tsx`](../../src/kiln/components/effects/StickyScrollReveal.tsx)

## Scroll story

Steps scroll in normal flow while a panel beside them pins and changes with the one being read. Inline on phones. A page-length story: the words scroll in normal flow while a panel beside them stays pinned and changes with the step being read. It never takes over the scroll; the page moves exactly as fast as the wheel. The position is one motion value, so frames cost no React renders; only the current step changes state. Below 768px the panel sits inline above each step's words instead of pinning.

**How it works.** It is a real overlay: focus is kept inside and given back on close, the page behind stops scrolling, and Escape closes the top layer only. Pointer and scroll movement goes through motion values, so following it causes no React render. Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move between the step buttons |
| Enter or Space | Scroll to that step |

### `ScrollStory`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `steps` (required) | `ScrollStoryStep[]` |  | The steps, in order. |
| `stickyTop` | `number` | `0` | Distance from the top of the screen at which the panel pins, px; the height of a fixed header. Default 0. |
| `keepRead` | `boolean` | `true` | Steps already read stay in full ink, so the column fills up as you go. Set false to dim them again once they pass. Default true. |
| `onStepChange` | `(index: number) => void` |  | Called once each time a different step becomes the one being read. |
| `container` | `RefObject<HTMLElement \| null>` |  | The scrolling element, when it isn't the page. Also set the CSS variable `--story-vh` on `className` to that element's height (for example `[--story-vh:520px]`) so steps and the panel size to it instead of the screen. |
| `panelClassName` | `string` |  | Class for the pinned panel's frame. |

Source: [`src/kiln/components/effects/ScrollStory.tsx`](../../src/kiln/components/effects/ScrollStory.tsx)

## Scroll timeline

A history told as you scroll: the rail fills, then each entry's title, words and tags arrive in turn. A history told as you scroll. A rail fills down to a reading line; each entry lights its dot as the rail reaches it, then its title, its words and finally its tags, one after another, so the further you read the more there is. Every entry keeps its full height from the start, so nothing below it moves, and the motion is opacity and transform tied to scroll. With reduced motion everything is simply shown.

**How it works.** Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: reduced motion
- Light and dark, and every colorway

### `ScrollTimeline`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `ScrollTimelineItem[]` |  | What to show, in order. |
| `line` | `number` | `0.6` | Where the reading line sits, as a fraction of the screen height from the top. The rail fills to it, and an entry is fully told once it has passed it. Default 0.6. |
| `headingLevel` | `2 \| 3 \| 4` | `3` | Heading level of each entry's title. Default 3. |
| `container` | `RefObject<HTMLElement \| null>` |  | The scrolling element, when it isn't the page. |

Source: [`src/kiln/components/effects/ScrollTimeline.tsx`](../../src/kiln/components/effects/ScrollTimeline.tsx)

## Parallax

Layers that drift at their own speed as the page scrolls, and can tilt as they go. Transform only. Moves its content at a different speed from the page, so layers at different distances read as depth. The offset is a motion value tied to scroll, so scrolling never re-renders React, and only transform changes. With reduced motion it stays still.

**How it works.** Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion
- Light and dark, and every colorway

### `Parallax`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `as` | `"div" \| "section" \| "article" \| "figure" \| "span" \| "li"` | `"div"` | Element to render. Default `div`. |
| `distance` | `number` | `80` | How far it drifts, in px, while it crosses the screen: from `+distance` as it enters to `-distance` as it leaves. Negative drifts the other way. Default 80. |
| `axis` | `"y" \| "x"` | `"y"` | Drift on the vertical (default) or horizontal axis. |
| `rotate` | `number` | `0` | Degrees to turn over the same pass, for cards that tilt as they drift. Default 0. |
| `container` | `RefObject<HTMLElement \| null>` |  | The scrolling element, when it isn't the page. |

Source: [`src/kiln/components/effects/Parallax.tsx`](../../src/kiln/components/effects/Parallax.tsx)

## Parallax section

Sections that hang back and fade as they leave, so the next one slides over them. Works at any height. A section that hangs back as you scroll past it, so the next one slides over it like a sheet over a stage: once its bottom edge reaches the bottom of the screen it moves slower than the page, eases back and fades. It works at any height, because nothing happens until the section is leaving. Give each section an opaque background and stack them in order; later sections paint over earlier ones. Transform and opacity only, tied to scroll; still under reduced motion. Nothing is laid over the content, so at rest it is the section and nothing else.

**How it works.** Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion
- Light and dark, and every colorway

### `ParallaxSection`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `as` | `"section" \| "header" \| "footer" \| "div" \| "article"` | `"section"` | Element to render. Default `section`. |
| `lag` | `number` | `0.35` | How much it hangs back as it leaves, as a share of its own height: 0 scrolls normally, 0.5 moves at half speed. Default 0.35. |
| `scale` | `number` | `0.94` | The scale it shrinks to by the time it has left. Default 0.94. |
| `dim` | `number` | `0.6` | How far it fades into what lies behind it by the time it has left, 0 to 1. Default 0.6. |
| `container` | `RefObject<HTMLElement \| null>` |  | The scrolling element, when it isn't the page. |
| `id` | `string` |  | Its id. |
| `aria-labelledby` | `string` |  | Id of the heading that names this part of the page. |
| `aria-label` | `string` |  | Its name for screen readers. |

Source: [`src/kiln/components/effects/ParallaxSection.tsx`](../../src/kiln/components/effects/ParallaxSection.tsx)

## Card journey

One card carries a page: it rests at each stop, then lifts, spins and glides to the next with a new face, while asides rise past it. One card carries a whole page. The section pins a stage while you scroll; at each stop the card rests, floating, showing that stop's face. Between stops it lifts, spins and glides to its next place, and the new face is on the other side when it lands. Each stop's aside rises in beside it and leaves faster than the card moves, for depth. Every stop has a real anchor, so links and `scrollIntoView` travel the same path. Scroll-linked transforms only, smoothed by a spring; with reduced motion the card stays put and changes face in place. Only the face being shown is interactive. At rest the card lies flat, so a video on it plays as smoothly as anywhere else.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Its loop runs on the compositor and stops while it is off screen. Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, calm
- Light and dark, and every colorway

### `CardJourney`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `stops` (required) | `JourneyStop[]` |  | The places the card rests, in order, with its face at each. |
| `length` | `number` | `1.2` | Scroll from one stop to the next, in viewport heights. Default 1.2. |
| `hold` | `number` | `0.45` | Share of each step the card rests before it moves on, 0 to 0.9. Default 0.45. |
| `spin` | `"y" \| "x" \| "none"` | `"y"` | Axis the card spins on as it changes face. "none" cross-fades in place. Default "y". |
| `turns` | `1 \| 3 \| 5` | `1` | Half-turns per change: 1 flips once, 3 spins one and a half times. Odd numbers only. Default 1. |
| `offset` | `number` | `0.22` | How far left or right a side stop rests, as a share of the stage's width. Default 0.22. |
| `lean` | `number` | `0` | Degrees a side stop leans at rest. Default 0: upright, which keeps a video and fine text on the card sharp and correctly clipped in every browser (Firefox misplaces video inside a rotated, rounded box). |
| `float` | `number` | `8` | How far it bobs at rest, in px. 0 keeps it still. A face showing a video always holds still. Default 8. |
| `container` | `RefObject<HTMLElement \| null>` |  | The scrolling element, when it isn't the page. Set `--journey-vh` on it to 1% of its height (e.g. `4.8px` for a 480px box) so the stage fills it. |
| `backdrop` | `ReactNode` |  | Behind everything in the pinned stage. Read the journey's progress inside it with `useJourney()`. |
| `foreground` | `ReactNode` |  | Above the asides and below the card: for things people use, such as floating controls, so no aside covers them. `useJourney()` works here too. |
| `onStopChange` | `(index: number) => void` |  | Called with the index of the stop nearest the card as it changes. |
| `cardClassName` | `string` |  | Classes for the card's surface: background, border, radius, padding. |
| `sizeClassName` | `string` |  | Size of the card. Default `w-[min(90vw,720px)] h-[min(76vh,540px)]`. |
| `aria-label` | `string` |  | Its name for screen readers. |

Source: [`src/kiln/components/effects/CardJourney.tsx`](../../src/kiln/components/effects/CardJourney.tsx)

## Drift field

Small live controls floating up the edges of a page at two speeds, looping back in from below. Small live controls floating in two columns at the edges of a stage, carried upwards as the page scrolls and looping back in from below, each column at its own speed. Pieces in a column are spaced evenly and share a speed, so they never collide; pinned pieces stay at the foot of their column. The field fills its positioned parent and only the pieces take the pointer. Transforms only; with reduced motion the pieces stay where they start.

**How it works.** Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion
- Light and dark, and every colorway

### `DriftField`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `DriftItem[]` |  | What to show, in order. |
| `progress` | `MotionValue<number>` |  | What carries the pieces upwards, in screen heights. Defaults to the page's own scroll. Pass CardJourney's `useJourney().progress` (stops) to drift with a journey instead. |
| `speed` | `{ left?: number; right?: number }` |  | Screen heights each column travels per unit of progress. Different speeds read as depth. Default { left: 0.6, right: 0.45 }. |
| `loop` | `number` | `1.5` | One loop, in screen heights: a piece leaves at the top and comes back from below, off screen. Default 1.5. |
| `inset` | `{ left?: string; right?: string }` |  | Distance from each edge. Default { left: "1.5rem", right: "4.5rem" } (room for a scroll rail on the right). |
| `itemClassName` | `string` |  | Classes for the box around each piece. |
| `aria-label` | `string` |  | Names the group of controls for screen readers. |

Source: [`src/kiln/components/effects/DriftField.tsx`](../../src/kiln/components/effects/DriftField.tsx)

## Secret hunt

Collectibles hidden around a page: each lifts away when found, a quiet notice keeps count, and finds can be remembered between visits.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion
- Light and dark, and every colorway

### `SecretHunt`

A hunt for secrets hidden around a page, in the manner of the collectibles in an adventure game. Put `<Secret id>` pieces anywhere inside it; picking one up plays a small lift and shows a quiet notice with the count. Finds can be remembered between visits. Nothing appears unless someone goes looking: the secrets are small, and the notice only answers a find.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `total` (required) | `number` |  | How many secrets there are to find. |
| `storageKey` | `string` |  | Where finds are remembered between visits (localStorage). Leave out to forget them on reload. |
| `onFound` | `(id: string, count: number) => void` |  | Called with the secret's id and the new count each time one is found. |
| `onComplete` | `() => void` |  | Called once, when the last secret is found. |
| `noticeFor` | `number` | `2800` | How long the notice stays, in ms. Default 2800. |
| `noticeClassName` | `string` |  | Classes for the notice (it sits fixed at the bottom centre by default). |

### `Secret`

One secret: a small button that lifts, spins and vanishes when picked up, and stays gone once found.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `id` (required) | `string` |  | Unique within the hunt. |
| `label` (required) | `string` |  | What the secret is, for screen readers ("A jade dragon"). |
| `children` | `ReactNode` |  | What it looks like. Default a small gem. |

Source: [`src/kiln/components/effects/SecretHunt.tsx`](../../src/kiln/components/effects/SecretHunt.tsx)

## Firefly

Small lights drifting and blinking across a dark area; catch one and it flares with a message. Small lights drifting slowly across their parent, blinking as they go, like fireflies in a dark field. Fill a positioned parent (they never take the pointer except on the light itself). With `message`, catching one makes it flare and shows the message beside it. Transform and opacity only, on the compositor; with reduced motion they glow in place without wandering.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Its loop runs on the compositor and stops while it is off screen. Changes are spoken to screen readers through a live region.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, calm
- Light and dark, and every colorway

### `Firefly`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `count` | `number` | `1` | How many wander about. Default 1. |
| `message` | `ReactNode` |  | Shown beside a firefly when someone catches it (clicks or presses it), for a few seconds. Leave out and the fireflies are only to look at. |
| `messageAt` | `"beside" \| "bottom"` | `"beside"` | Where the message shows: beside the firefly, opening towards the middle of the parent (default), or in a pill at the bottom of the screen, for fireflies that drift behind other content. |
| `onCatch` | `() => void` |  | Called when one is caught. |
| `pace` | `number` | `14` | Seconds per wander, roughly; each firefly gets its own. Default 14. |
| `label` | `string` | `"A firefly"` | Name of a firefly for screen readers, when `message` makes it a button. Default "A firefly". |
| `fireflyClassName` | `string` |  | Classes for each light: its colour comes from the text colour. Default `text-accent`. |

Source: [`src/kiln/components/effects/Firefly.tsx`](../../src/kiln/components/effects/Firefly.tsx)

## Card fan

A hand of cards dealt out of one stack onto an arc; a card lifts out of the hand while hovered or focused, and its face can play something. A hand of cards fanned out on an arc, each overlapping the one before like a hand held to read. It deals itself out of a single stack as it comes into view, and a card lifts out of the hand while it is hovered or focused, so its face can play something. On narrow screens the hand lays out as a row you can scroll sideways. Transform only.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Pointer and scroll movement goes through motion values, so following it causes no React render. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: reduced motion
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move to the next card (it lifts) |

### `CardFan`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `cards` (required) | `FanCard[]` |  | The cards in the hand, from left to right. |
| `spread` | `number` | `22` | Degrees between the outermost cards. Default 22. |
| `overlap` | `number` | `0.28` | How much each card covers the next, as a share of its width. Default 0.28. |
| `lift` | `number` | `26` | How far a lifted card rises, in px. Default 26. |
| `deal` | `"scroll" \| "view"` | `"scroll"` | How the hand is dealt: "scroll" deals it out of a stack as it scrolls into view and gathers it again on the way back; "view" deals it once when it comes into view. Default "scroll". |
| `onActiveChange` | `(id: string \| null) => void` |  | Called with the lifted card's id, or null when none is. |
| `cardClassName` | `string` |  | Classes for every card: give them a size, e.g. `w-44 aspect-[4/5]`. |
| `aria-label` | `string` |  | Its name for screen readers. |

Source: [`src/kiln/components/effects/CardFan.tsx`](../../src/kiln/components/effects/CardFan.tsx)

## Stamp trail

Credentials as seals pressed into the page as you scroll, at their own depth beside their details; the top few show until Show more carries the trail on. Credentials as seals pressed into the page as you scroll. Each row is a round seal (its words run round the edge, its mark sits in the middle and an inked ring shows how much of it is filled) beside its details. As a row comes up the screen its seal comes down out of the air, turns square and presses in; the ring inks itself; and the seal drifts at its own depth against the text, so a long list still reads as one parallax trail. Only the first `initialCount` show until "Show more", which carries the trail on with the rest. Every row keeps its height from the start, the motion is transform and opacity tied to scroll, and with reduced motion every seal is simply pressed.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Any size in pixels
- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: reduced motion
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Show or fold the rest |

### `StampTrail`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `StampTrailItem[]` |  | What to show, in order. |
| `initialCount` | `number` | `2` | How many show before "Show more". Default 2. Pass `items.length` to show them all. |
| `size` | `number` | `176` | Seal diameter in px on wide screens; phones get four fifths. Default 176. |
| `alternate` | `boolean` | `true` | Swap the seal's side on every other row (wide screens). Default true. |
| `open` | `boolean` |  | Whether the rest are shown; leave out to let the trail keep it. |
| `defaultOpen` | `boolean` | `false` | Starting state when uncontrolled. Default false. |
| `onOpenChange` | `(open: boolean) => void` |  | Called when it opens or closes. |
| `container` | `RefObject<HTMLElement \| null>` |  | The scrolling element, when it isn't the page. |

Source: [`src/kiln/components/effects/StampTrail.tsx`](../../src/kiln/components/effects/StampTrail.tsx)
