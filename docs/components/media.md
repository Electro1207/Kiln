# Media

Players, carousels and galleries for video, sound and pictures.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Video player

Chapters and frame previews on the scrubber, speed and quality that keep your place, captions, picture-in-picture, theater and full screen. Every control switches on or off, and it takes a ref, events, markers, controls and a panel of your own.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render. Icons that change share one cell and cross-fade through a small blur. Scrolling is the browser's own, and it stretches and springs back at the edge. Changes are spoken to screen readers through a live region. It waits until it is on screen before it starts.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: captions, reduced motion, calm, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Space or K | Play or pause |
| J or L, ← → | Back or forward |
| M | Mute |
| C | Captions on or off |
| F or T | Full screen or theater |

### `VideoPlayer`

A video player in the house style. A poster with the title and one play button; then a quiet top bar (title and chapter) and a bottom bar with a chaptered scrubber, frame previews, elapsed and remaining time. Double click either side to skip ten seconds (again to keep going), the middle for full screen. Settings hold speed, quality that keeps your place, captions with a text size, and a chapter list with frames. Keyboard: Space/K, J/L, arrows, M, C, F, T, 0–9, < and >, and ? for the list. Controls fade on idle; nothing moves that shouldn't, and every menu renders inside the player so it works in full screen.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `string` |  | The accessible name of the player. Shown on the poster and top bar unless `showTitle` is false. |
| `subtitle` | `string` |  | A short line under the title on the poster and the top bar (a series, an episode, a credit). |
| `showTitle` | `boolean` | `true` | Show the title and subtitle on the poster and the top bar. Defaults to true. |
| `renditions` | `VideoRendition[]` |  | Several sizes of one video, with a quality menu. Give this or `src`. |
| `src` | `string` |  | One video file, without a quality menu. Give this or `renditions`. |
| `initialQuality` | `string` |  | Label of the rendition to start with. Defaults to the middle one. |
| `poster` | `string` |  | Picture shown before it plays. |
| `captions` | `false \| { src: string; label: string; lang: string }` |  | A WebVTT captions file, or `false` to leave captions out even when `cues` are given. |
| `cues` | `VideoCue[]` |  | Captions from data, used when there is no captions file. |
| `chapters` | `VideoChapter[]` | `[]` | Chapters, with their start times. |
| `timelineSplit` | `boolean` | `true` | Draw the scrubber as one segment per chapter, with a gap between. Defaults to true; false draws one bar. |
| `showChapterTitle` | `boolean` | `false` | Show the current chapter's title in the control bar. |
| `markers` | `VideoMarker[]` |  | Numbered markers on the scrubber. |
| `skipButtons` | `number \| false` | `10` | Seconds the skip buttons and J and L jump, or `false` to hide the skip buttons. Defaults to 10. |
| `volume` | `boolean` | `true` | The volume button and slider (and the M and arrow keys). Defaults to true. |
| `speed` | `boolean` | `true` | The speed choices, the speed badge and the `&lt;` `>` keys. Defaults to true. |
| `quality` | `boolean` | `true` | The quality choices, when there are several renditions. Defaults to true. |
| `pip` | `boolean` | `true` | The picture-in-picture button. Defaults to true. |
| `theaterButton` | `boolean` | `true` | The theater button, which also needs `onTheaterChange`. Defaults to true. (`theater` itself is the current state.) |
| `fullscreen` | `boolean` | `true` | The full screen button and the F key. Defaults to true. |
| `keyboard` | `boolean` | `true` | Built-in keyboard shortcuts. Defaults to true. `onKeyDown` still works when false. |
| `autoHideControls` | `number \| false` | `HIDE_AFTER` | Milliseconds of stillness before the controls fade while playing, or `false` to keep them. Defaults to 2600. |
| `bigPlayButton` | `boolean` | `true` | The large play button on the poster. Defaults to true. Without it the control bar shows from the start. |
| `controlsStart` | `(player: VideoPlayerHandle) => ReactNode` |  | Your own controls at the end of the left group, after the volume. |
| `controlsEnd` | `(player: VideoPlayerHandle) => ReactNode` |  | Your own controls at the start of the right group, before captions. |
| `overlay` | `(player: VideoPlayerHandle) => ReactNode` |  | Rendered inside the player, so it stays visible in full screen. It sits over the picture and the control bar, in a layer that lets pointer events through: give your own panel `pointer-events-auto`. |
| `onKeyDown` | `(e: ReactKeyboardEvent, player: VideoPlayerHandle) => void` |  | Called first for every key pressed in the player (not in a text field). Call `preventDefault()` to skip the built-in shortcut. |
| `shortcuts` | `VideoShortcut[]` |  | Your own shortcuts, added to the shortcuts sheet. |
| `onTimeUpdate` | `(time: number) => void` |  | About four times a second while it plays, and on every seek. |
| `onPlay` | `() => void` |  | Called when it starts playing. |
| `onPause` | `() => void` |  | Called when it pauses. |
| `onEnded` | `() => void` |  | Called when it reaches the end. |
| `onSeek` | `(time: number) => void` |  | After a seek lands, with the new time. |
| `onLoadedMetadata` | `(duration: number) => void` |  | Called with the length in seconds, once it is known. |
| `onRateChange` | `(rate: number) => void` |  | Called with the new playback speed. |
| `onVolumeChange` | `(state: { volume: number; muted: boolean }) => void` |  | Called with the new volume and whether it is muted. |
| `onFullscreenChange` | `(fullscreen: boolean) => void` |  | Called when it enters or leaves full screen. |
| `previews` | `Previews` |  | A sprite of preview frames for the scrubber: `cols` across, one frame every `interval` seconds. |
| `autoPlay` | `boolean` | `false` | Plays on its own, muted, while at least 40% of it is on screen, and pauses when it scrolls away. Once the viewer pauses it, it stays paused. Browsers only allow muted autoplay, so this also starts the player muted. |
| `loop` | `boolean` | `false` | Start again from the beginning when it ends. |
| `defaultMuted` | `boolean` |  | Start with the sound off. Defaults to `autoPlay`. |
| `freeze` | `boolean` | `false` | Hold the picture still while true: the current frame is shown as an image and the video keeps playing underneath, sound and all. Use it while the player moves in 3D (a card turning, a flip): browsers clip a playing video's layer unreliably inside 3D transforms. |
| `theater` | `boolean` | `false` | Theater mode is the page's to lay out; the player only asks for it. |
| `onTheaterChange` | `(v: boolean) => void` |  | Called when theater mode turns on or off. |

### `VideoPlayerControl`

A control for the bar, in the player's own style: use it in `controlsStart` and `controlsEnd`. `label` is the accessible name and tooltip, `keyHint` is appended to the tooltip, `active` marks a toggle that is on (it gets the underline the captions button has).

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `label` (required) | `string` |  | Visible label, and its name for screen readers. |
| `keyHint` | `string` |  | Shortcut shown in the tooltip. |
| `active` | `boolean` |  | Marks the control as on. |
| `onClick` (required) | `() => void` |  | Called when it is pressed. |
| `children` (required) | `ReactNode` |  | What goes inside. |

Source: [`src/kiln/components/media/VideoPlayer.tsx`](../../src/kiln/components/media/VideoPlayer.tsx)

## Media player

An audio player that scrubs along the track’s real waveform, with skip, playback speed and volume. An audio player: the cover, what is playing, and a waveform of the track's real loudness that you scrub with the pointer or the arrow keys. Back and forward fifteen seconds, playback speed for spoken word, and volume. All of it moves on transforms: the played part of the waveform is revealed by two opposite translations, never by changing a width.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Movement runs on Kiln's soft spring, using transform and opacity. Pointer and scroll movement goes through motion values, so following it causes no React render. Icons that change share one cell and cross-fade through a small blur.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: reduced motion, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Space or K | Play or pause |
| ← → | Seek on the waveform |
| Home or End | Go to the start or end |

### `MediaPlayer`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `string` |  | Its heading. |
| `artist` (required) | `string` |  | Name under the title. |
| `duration` (required) | `number` |  | Length in seconds. The file's own length wins once it loads. |
| `cover` | `{ src: string; alt: string }` |  | Cover picture. |
| `src` | `string` |  | A real audio file (a video file works too; only its sound plays). Without one the player runs a silent clock of `duration` seconds, so the controls can be designed and tested without a track. |
| `peaks` | `number[]` |  | Loudness of the track from 0 to 1, evenly spaced from start to end; drawn as the waveform you scrub. Work it out once (decodeAudioData, then the RMS of each slice) and pass the numbers. Without it the bar is drawn flat. |
| `playing` | `boolean` |  | Controlled playback. Leave out and use `defaultPlaying` to let the player keep its own. |
| `defaultPlaying` | `boolean` | `false` | Whether it starts playing when uncontrolled. Browsers may refuse autoplay, which reports `false`. |
| `onPlayingChange` | `(playing: boolean) => void` |  | Fires when playback starts or stops, including when the track ends or the browser blocks play. |
| `volume` | `number` |  | Controlled volume from 0 to 100. |
| `defaultVolume` | `number` | `70` | Starting volume from 0 to 100 when uncontrolled. Default 70. |
| `onVolumeChange` | `(volume: number) => void` |  | Fires with the new volume (0 to 100) when the slider moves. |
| `muted` | `boolean` |  | Controlled mute. |
| `defaultMuted` | `boolean` | `false` | Whether it starts muted when uncontrolled. |
| `onMutedChange` | `(muted: boolean) => void` |  | Fires when mute toggles, including when the volume slider unmutes it. |
| `currentTime` | `number` |  | Controlled position in seconds. Changing it seeks; the audio element stays the source of truth while playing, so only values that differ from the last reported time cause a seek. |
| `defaultCurrentTime` | `number` | `0` | Starting position in seconds when uncontrolled. |
| `onTimeChange` | `(time: number) => void` |  | Fires on every seek and about once a second while playing, with the exact position in seconds. |

Source: [`src/kiln/components/media/MediaPlayer.tsx`](../../src/kiln/components/media/MediaPlayer.tsx)

## Audio spectrum

A live frequency meter: bars read from the real sound of a file, a video or your microphone. A live frequency meter. The bars are the real spectrum of the sound (an `AnalyserNode`, read every frame), so with silence they sit flat. Give it a file (`src`), a media element you control (`media`) or the microphone (`stream`). Each bar is only a transform written straight to the DOM, so nothing re-renders while it plays.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, no flashing, high contrast, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Play or pause the file |

### `AudioSpectrum`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `src` | `string` |  | An audio file (a URL, or a `blob:` URL from a file picker). The component plays it itself and shows a play button. |
| `media` | `RefObject<HTMLMediaElement \| null>` |  | An `&lt;audio>` or `&lt;video>` somebody else plays. The sound keeps playing as before. |
| `stream` | `MediaStream \| null` |  | A live `MediaStream`, such as the microphone. It is only measured, never played back (that would echo). |
| `playing` | `boolean` |  | Whether `src` is playing. Leave out to let it keep its own. |
| `defaultPlaying` | `boolean` | `false` | Whether it starts playing. |
| `onPlayingChange` | `(playing: boolean) => void` |  | Called when it starts or stops. |
| `bars` | `number` | `32` | How many bars. Default 32. |
| `variant` | `"bars" \| "mirrored"` | `"bars"` | `bars` grow up from the floor; `mirrored` grows both ways from the middle. Default bars. |
| `size` | `Size` | `"md"` | Height of the meter. Default md. |
| `showPeaks` | `boolean` | `true` | Show a thin cap that holds the recent peak of each bar, then falls. Default true. |
| `smoothing` | `number` | `0.7` | Analyser `smoothingTimeConstant`, 0 to 1. Default 0.7. |
| `fftSize` | `number` | `2048` | Analyser `fftSize`, a power of two from 32 to 32768. Default 2048. |
| `crossOrigin` | `"anonymous" \| "use-credentials"` | `"anonymous"` | `crossOrigin` of the hidden `&lt;audio>` made for `src`. Default "anonymous", which a cross-origin file must allow with CORS headers or the bars stay flat. |
| `decorative` | `boolean` | `false` | Hide the meter from screen readers (the play button stays). Use it when the meter sits beside a player or mic control that already says what is happening, so it isn't read out as an extra picture. Default false. |

Source: [`src/kiln/components/media/AudioSpectrum.tsx`](../../src/kiln/components/media/AudioSpectrum.tsx)

## Carousel

Drag or flick with momentum and it settles on a slide; arrows and keys work too.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render. Icons that change share one cell and cross-fade through a small blur. Dragging past the end meets resistance, then springs back. Changes are spoken to screen readers through a live region.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ← → | Previous or next slide |
| Tab | Move to the dots, arrows and pause button |

### `Carousel`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `slides` (required) | `ReactNode[]` |  | The slides, in order. |
| `label` (required) | `string` |  | Visible label, and its name for screen readers. |
| `value` | `number` |  | Controlled index of the first visible slide. Leave out to let the carousel keep its own. |
| `defaultValue` | `number` | `0` | Where an uncontrolled carousel starts. Default 0. |
| `onChange` | `(index: number) => void` |  | Called with the new index, controlled or not. |
| `perView` | `number` | `2` | Slides visible at once from 720px wide. Phones always show one with a peek of the next. |
| `gap` | `number` | `16` | Space between items, in pixels. |
| `autoPlay` | `number` |  | ms between automatic advances; leave out for no autoplay. It stops while the pointer or focus is on the carousel, never runs under `calm` or `reduceMotion`, and shows a pause button (WCAG 2.2.2). |

Source: [`src/kiln/components/media/Carousel.tsx`](../../src/kiln/components/media/Carousel.tsx)

## Masonry gallery

Pictures of mixed heights in columns, rising in as they scroll into view. Pictures of mixed heights in columns. Each rises in as it enters the view; `calm`, `reduceMotion` and `noFlashing` show them at once and stop the hover zoom.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. It waits until it is on screen before it starts.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion, no flashing
- Light and dark, and every colorway

### `Masonry`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `MasonryItem[]` |  | What to show, in order. |
| `columns` | `2 \| 3 \| 4` | `3` | How many columns there are when there is room. |

Source: [`src/kiln/components/media/Masonry.tsx`](../../src/kiln/components/media/Masonry.tsx)

## Compare slider

Before and after with a handle you drag or move with the arrow keys.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ← → or ↑ ↓ | Move the handle by 2% |
| Shift + arrows | Move by 10% |
| Home or End | Show all of one side |

### `CompareSlider`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `before` (required) | `ReactNode` |  | What is on the left of the handle. |
| `after` (required) | `ReactNode` |  | What is on the right of the handle. |
| `beforeLabel` | `string` | `"Before"` | Label over the left side. |
| `afterLabel` | `string` | `"After"` | Label over the right side. |
| `value` | `number` |  | Controlled split, 0..100. Leave out to let the slider keep its own. |
| `defaultValue` | `number` |  | Where an uncontrolled slider starts, 0..100. Default 50. |
| `onChange` | `(value: number) => void` |  | Called with the new split (whole number), controlled or not. |
| `initial` | `number` | `50` | Same as `defaultValue`; kept for existing code. |
| `label` | `string` | `"Compare"` | Accessible name for the handle. |

Source: [`src/kiln/components/media/CompareSlider.tsx`](../../src/kiln/components/media/CompareSlider.tsx)

## Marquee

An endless row without a seam, which eases to a stop under the pointer. An endless row. Content is drawn twice and wrapped by its own width, so the loop has no seam; hovering eases the speed down rather than stopping dead. A pause button (WCAG 2.2.2) fades in on hover or focus, and is always shown with `screenReaderHints`.

**How it works.** Pointer and scroll movement goes through motion values, so following it causes no React render. Icons that change share one cell and cross-fade through a small blur. Scrolling is the browser's own, and it stretches and springs back at the edge. It waits until it is on screen before it starts.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Focus the row (it pauses) and the pause button |
| Enter or Space | Pause or resume |

### `Marquee`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `speed` | `number` | `40` | Pixels per second. Negative runs the other way. |
| `gap` | `number` | `40` | Space between items, in pixels. |
| `pauseOnHover` | `boolean` | `true` | Ease to a stop while the pointer is over it. |
| `label` | `string` |  | Visible label, and its name for screen readers. |

Source: [`src/kiln/components/media/Marquee.tsx`](../../src/kiln/components/media/Marquee.tsx)
