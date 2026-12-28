# Kiln: guide for agents building UI with it

Kiln is a folder of React + Tailwind v4 + Motion components. It reaches a project in one of two ways: copied in as `src/kiln/` (shadcn CLI, the `kiln-add.mjs` script, or by hand), or installed as the npm package `@electro1207/kiln`. Read this file before writing any UI. Rules are binding; the code in `components/` is the reference for props (every prop has JSDoc).

Peer deps: `react`, `react-dom`, `motion`, `lucide-react`, `tailwindcss` v4, `@tailwindcss/vite`.

## 1. Setup (Vite + React + Tailwind v4)

Skip anything already done. Paths assume this folder is `src/kiln/`.

```bash
npm i motion lucide-react
npm i -D tailwindcss @tailwindcss/vite
```

`vite.config.ts`: add `tailwindcss()` (from `@tailwindcss/vite`) to `plugins`.

`src/index.css` (order matters):

```css
@import "tailwindcss";
@import "./kiln/kiln.css";
```

`src/main.tsx`:

```tsx
import "./index.css";
import { MotionConfig } from "motion/react";
import { ThemeProvider } from "./kiln/theme";

<ThemeProvider>
  <MotionConfig reducedMotion="user">
    <App />
  </MotionConfig>
</ThemeProvider>
```

`index.html` `<head>`: the font and a script that sets `.dark` before first paint (storage key is `kiln-theme`):

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet" />
<script>
  try {
    var m = localStorage.getItem("kiln-theme") || "system";
    if (m === "dark" || (m === "system" && matchMedia("(prefers-color-scheme: dark)").matches)) document.documentElement.classList.add("dark");
  } catch (e) {}
</script>
```

Accessibility (optional, recommended): wrap the app in `AccessibilityProvider` (from `kiln/a11y`, inside `MotionConfig`) and put an `<AccessibilityMenu />` in the header, so people can set text size, motion, contrast and more. Every component works without the provider; see section 10.

Theme: `useTheme()` gives `{ mode, resolved, setMode, toggle, colorways, colorway, setColorway }`; `ThemeToggle` (primitives) is the ready-made switch. Dark mode is the `.dark` class on `<html>`.

Colorways (whole colour themes from a few colours, switchable at runtime): pass `colorways` to `ThemeProvider` (each `{ id, name, light?: { ground, ink, accent, surface?, … }, dark?: {…}, radius? }`; `kilnColorways` in `colorway.ts` are examples) and `defaultColorway`; `ColorwayPicker` (primitives) shows them as swatches. A colorway with only `light` or only `dark` switches the page to that mode. `<Colorway colors={…}>` colorways one part of a page. Every other token is derived, with button text kept at 4.5:1. `tokens.css` still holds the defaults.

Toasts need `<ToastProvider>` (from `components/notices/Toast`) above any `useToast()` call. Overlays (Dialog, Drawer, AlertDialog, CommandPalette, SpotlightSearch, KeyboardShortcutsSheet, ProductTour, CartDrawer, ProductQuickView, Banner) are always controlled (`open` + `onOpenChange`).

### Installed from npm instead

If `@electro1207/kiln` is in `package.json`, do not copy files. In your CSS: `@import "tailwindcss"; @import "@electro1207/kiln/styles.css";` (that file already scans the package for class names). For the smallest CSS, run `npx kiln-css` before each build and add `@import "./kiln-sources.css";` after it: Tailwind then scans only the Kiln files the app imports. Import everything from the package root, `import { Button, Alert } from "@electro1207/kiln"`, or from a folder entry such as `"@electro1207/kiln/overlays"` (folder names as below). Wrap the app in `ThemeProvider` and `MotionConfig` as above. Every other rule in this guide is the same; read the paths below as folder names, and read props from `node_modules/@electro1207/kiln/lib/**/*.d.ts`. Two type names differ from the source files: `ChatThreadMessage` (the type in `ChatThread`), `AnchoredPlacement` and `OverlayPlacement` (`Placement` in `shared/`).

## 2. Find a component

Look here first, then open the file for props. `a11y.tsx` (in `kiln/`, next to `cn.ts`) is the accessibility core; see section 10. Imports use real paths, e.g. `import { Button } from "./kiln/components/buttons/Button"`. All paths below are under `kiln/components/`. Names in parentheses are the file's other exports.

### `accessibility/`
- `AccessibilityMenu` — A popover or panel of profiles and fine-tune switches; saved on the device, applied page-wide. Needs `AccessibilityProvider`
- `SkipLink` — Hidden until a keyboard user reaches it, then fades in and jumps past the navigation
- `VisuallyHidden` — Text for screen readers only; `focusable` reveals it on focus
- `announce` (announce, useAnnounce) — Say something to screen readers without moving focus; no provider needed

### `ai/`
- `ChatMessage` (ChatMessage, AssistantMark) — One chat message, user or assistant, with avatar and name; AssistantMark is the logo
- `Citation` (Citation, Sources) — Inline citation chips with a hover card, and the list of everything it read
- `MessageActions` — Copy, rate up or down, and regenerate, under an answer; the row is a named group (`labels.actions`)
- `ModelPicker` — A select-like listbox of models with a description and speed and cost badges
- `PromptInput` — Assistant composer: grows with text, attachments, model picker, Send turns into Stop while streaming
- `Reasoning` — The model’s thinking behind one line: open while it works, folded when it’s done
- `StreamingText` — An answer that writes itself in token by token; earlier text never re-renders
- `Suggestions` — Prompt starters as chips; they scroll sideways on a phone
- `ToolCall` — A tool the assistant wants to run, with its arguments, waiting for Approve or Deny
- `UsageMeter` — Tokens or credits against a limit: a bar and figures, with warning and over states in words and icons (`role="meter"`)
- `VoiceInput` — A mic button with a live level meter (motion values, no state per frame), the recording and the transcript; copes with a blocked microphone

### `app-shells/`
- `AppShell` — A tinted frame with a collapsible sidebar and a top bar around a sheet; a drawer on phones
- `GridList` (PeopleGrid, ProjectGrid) — People as cards with a split footer of actions, and projects as compact tiles
- `HeadingParts` (CollapsingActions, CardHeading) — Page-heading actions that fold into a menu when narrow; CardHeading for the top of a card
- `PageHeading` (HeadingTabs, SectionHeading, PageHeading) — Page, section and card headings; a page's secondary actions fold into a menu when it gets narrow
- `StackedLayout` — One top bar, the page heading on the ground, then the content on a sheet; the links fold into a panel on phones
- `StackedList` — Rows with a picture, two lines each side and a chevron; switch to select mode for checkboxes

### `buttons/`
- `Button` — The main way to act: five variants, three sizes, icons, and a loading state that keeps its width; `shape` makes one button a pill or square without changing the theme; pass `href` (and `external` for a new tab) and it is an anchor with the same look
- `ButtonGroup` — Related buttons joined into one strip, and a main action with its alternatives in a menu
- `CopyButton` — Copies text and confirms with a drawn tick
- `HoldButton` — For actions that cannot be undone: fills while held, rewinds when released early
- `IconButton` — A square or round button that shows only an icon and is named for screen readers
- `Link` — Inline text link with an underline that draws in from the left
- `MagneticButton` — A button that leans gently towards the pointer before you reach it
- `SegmentedControl` — Switch between views; the selection fades onto the one you pick
- `SplitButton` — A main action with a menu of related actions beside it
- `ToggleButton` — A button that stays on, with its icon swapping as it does

### `cards/`
- `Card` (Card, CardHeader, MediaCard, InteractiveCard) — Plain surface with CardHeader; MediaCard and InteractiveCard (selectable) too
- `ExpandableCard` — A card that grows into its own detail view; press Esc or the cross to send it back
- `FloatingCard` — A card that hangs in the air: bobs at rest, leans towards the pointer, drifts against the page; contents stay interactive
- `PricingCard` (BillingToggle, PricingCard) — Plans with a billing switch; the prices roll to their new figures
- `TiltCard` (TiltCard, TiltLayer) — A card that leans towards the pointer in 3D, with layers floating above its surface

### `charts/`
- `AreaChart` — Layers of a total over time, with a readout of every layer under the cursor
- `BarChart` — Bars that grow from the baseline, with the current period in the accent
- `DonutChart` — Parts of a whole, drawn in one after another; hover a segment or its legend row
- `FunnelChart` — Stages that narrow, with how many went on at each step
- `GaugeChart` — A half-ring meter with an optional target mark; the fill stops dead on its value
- `LineChart` — A line that wipes in, with a cursor that follows the pointer or the arrow keys
- `RadarChart` — Scores on spokes for one or two series; the spoke nearest the pointer is read out
- `SankeyChart` — Amounts flowing between columns; hover a node or band to bring its connections forward
- `Sparkline` — A word-sized trend for running text and table cells
- `TreemapChart` — Parts of a whole as tiles sized by value; hover reads out a tile without flicker across the gaps
- `YearHeatmap` — A whole year of daily counts with weekday and month labels
- `ChartA11y` (ChartShell, ChartDataTable, patterns and marker shapes) — Shared by every chart: the summary, the data table, colour-safe patterns and markers

### `choice-controls/`
- `Checkbox` — A drawn tick, an indeterminate dash, and a group with select all
- `CheckboxGroup` — Checkboxes with a select-all parent that goes indeterminate
- `ColorPicker` (ColorPickerPanel, ColorPicker) — Saturation and brightness, hue and alpha, typed values, the screen eyedropper where supported, and saved swatches; inline or in a popover
- `ColorSwatches` — Pick one colour from a set; the ring fades onto it
- `RadioGroup` — One choice from a short list, as rows or as tiles whose ring fades in place
- `Rating` — Stars with a hover preview and a small wave when picked
- `Slider` — One value or a range, with a value bubble while dragging and full keyboard steps
- `Switch` — On or off, taking effect at once

### `commerce/`
- `CartDrawer` — Line items, steppers, rows that fold away, a free-shipping bar and totals that add up; a removed line is announced (`labels.removed`)
- `CategoryFilters` (CategoryFilters, FilterPanel) — Facets with counts, a price range and colours; chips for what's on; a drawer on phones
- `CheckoutForm` — Contact, address, delivery and a demo payment step beside a summary that stays in view
- `commerce` — Types and money maths (cents) shared by the commerce components; not a component
- `CouponField` — A promo code box with async `onApply`; an applied code becomes a removable chip
- `Invoice` — An invoice or receipt as a document, with totals computed from its lines
- `OrderHistory` — Past orders with status, items, tracking that folds open and buy again; tracking steps are read as done or not yet (`labels.stepDone`, `stepPending`)
- `ProductGallery` — Large picture, thumbnails, a magnifier under the pointer, swipe on phones, arrow keys
- `ProductQuickView` — A product in a dialog: gallery, colour, size with sold-out sizes struck, quantity and add to cart
- `ReviewsSummary` (Stars, ReviewsSummary) — Average, a distribution that grows in, sorting and helpful votes
- `ShipmentTracker` — Ordered, shipped, out for delivery, delivered, with times; the line fills to the current step, vertical on phones
- `SizePicker` — Product size chips with sold-out sizes struck through

### `communication/`
- `ChatThread` — Messages grouped by sender, a typing indicator, and a pill that takes you down to new messages
- `CommentFeed` — A thread of comments and events with a box to add one; new comments rise into place
- `CommentThread` — Nested replies, reactions whose counts roll, and Edit or Delete on your own comments
- `MessageComposer` — Grows with the text, holds attachments, and its send button fills in when there is something to send

### `data-display/`
- `Avatar` (Avatar, AvatarGroup) — A person as a picture or initials, each with a colour of their own, alone or in a group
- `CodeBlock` — Highlighted code with line numbers and a copy button
- `DescriptionList` — The details of one thing as terms and values; values people paste elsewhere can be copied
- `HeatStrip` — Half a year of daily counts at a glance; the readout follows the pointer without flicker
- `Kbd` — A key cap that presses down when the real key does
- `List` (List, ListItem) — Rows with a leading picture and trailing detail; swipe left for actions
- `NumberTicker` — Digits that roll to their new value, like a departure board
- `Stat` — A key figure that counts up once it comes into view, with its change against the last period
- `Tag` (Tag, TagGroup) — Labels in six tones, removable; in a TagGroup they make room for each other smoothly
- `Timeline` — An activity feed whose entries rise in one after another

### `dev-tools/`
- `DiffViewer` — Two versions side by side or unified, with the changed words marked and unchanged stretches folded away; changed lines are prefixed for screen readers (`labels.addedLine`, `removedLine`)
- `JSONViewer` — A document as a tree: fold branches, copy any path or value, and search to open what matches
- `LogStream` — A live tail with level filters that pauses under the pointer and renders only the rows in view
- `Terminal` — Scrollback with coloured output, a typed prompt with a blinking caret, and auto-scroll that lets go when you scroll up
- `TerminalScript` — Plays a scripted session in a Terminal: commands typed at a human pace, output line by line, a prompt a `cd` can change; click or a key skips; then the prompt takes real commands, and takes focus so people can type at once (`focusWhenDone`)

### `effects/`
- `AnimatedBeam` — Curved connectors with a light travelling along them, drawn as a moving dash
- `AnimatedList` — Items landing one at a time at the top of a stack, like notifications
- `BorderBeam` — A short bright segment running round a card’s border, following its radius exactly
- `CardJourney` (CardJourney, useJourney) — One pinned card carries a page: it rests at each stop, then lifts, spins and glides to its next place with a new face; asides rise past it; each stop has a real anchor; a stop's `content({ active, moving })` can swap video for a still while it turns
- `DriftField` — Small live controls floating up the edges of a page in two columns at their own speeds, looping back in from below; `pin` keeps one at the foot of its column
- `SecretHunt` (SecretHunt, Secret, useSecretHunt) — Collectibles hidden around a page: each `Secret` lifts away when found, a quiet notice keeps count, finds can be remembered (`storageKey`)
- `Firefly` — Small lights drifting and blinking across a positioned parent; with `message`, catching one makes it flare and speak, beside it or in a pill at the bottom (`messageAt`)
- `CardFan` — A hand of cards dealt out of one stack onto an arc as it scrolls into view (`deal`); a card lifts while hovered or focused and its `content({ active })` can play something; a sideways row on phones
- `Dock` — macOS magnification by transform only: icons swell, neighbours part, the bar widens
- `OrbitingCircles` — Icons circling a centre on the compositor, upright the whole way round
- `ParallaxSection` — Sections that hang back and fade as they leave, so the next one slides over them; works at any height
- `Parallax` — Layers that drift at their own speed as the page scrolls, and can tilt as they go; `distance` sets how far
- `Reveal` — Anything you wrap rises into place, with a fade, the first time it scrolls into view; stagger siblings with `delay`
- `ScrollStory` — Page-length steps in normal flow beside a panel that pins and changes with the step being read; read steps stay lit; inline on phones
- `ScrollTimeline` — A history told as you scroll: the rail fills, then each entry's title, words and tags arrive in turn
- `StampTrail` — Credentials as seals pressed into the page as you scroll: words round the edge, a mark in the middle, an inked ring for the score; each seal drifts at its own depth beside its details, and only the first `initialCount` show until Show more carries the trail on
- `StickyScrollReveal` — Words scroll past a picture that stays pinned and cross-fades with each step, inside a box of fixed height

### `forms/`
- `AuthForms` — One card for all three; fields come and go and the card eases to its new height
- `AvatarUpload` — Upload, then drag and zoom inside a round frame; the result is a 512px PNG
- `ErrorSummary` — Every error of a form in one alert that takes focus; each line links to its field
- `Fieldset` — A real fieldset and legend with a description and a group error
- `ImageCropper` — Pan and zoom a picture inside a round frame (used by AvatarUpload)
- `InlineEdit` — Click or press Enter to edit text where it sits; Escape puts it back
- `KeyValueEditor` — Environment-variable rows with validation and secrets that stay masked until revealed; adding and removing a row is announced (`labels.added`, `removed`)
- `SaveBar` — Bar that rises from the bottom when a form has unsaved changes
- `SettingsSection` (SettingsSection, SettingsRow) — Label column beside a panel of controls, and a bar that rises when there are unsaved changes

### `guidance/`
- `KeyboardShortcutsSheet` — Press ? for a filterable, grouped list of every shortcut (`labels.count` is spoken under `screenReaderHints`)
- `OnboardingWizard` — Steps that check themselves, Back that keeps your answers, and a summary with links back
- `ProductTour` — Coach marks: a hairline spotlight dims the page around one feature and eases onto the next, following it as the page scrolls

### `marketing/`
- `BentoGrid` (BentoGrid, BentoTile) — Tiles of different sizes, each with a small live picture; reflows to two columns and then one
- `BlogList` — Articles with cover, category, reading time and author
- `CTASection` — The closing ask: a field of colour, or a split with a picture
- `Changelog` (Changelog, parseChangelog) — Releases with what is new, improved and fixed; `filter` narrows to one kind, `initialCount` holds older ones back, `parseChangelog` reads a Keep a Changelog CHANGELOG.md
- `ContactSection` — Offices beside a short form that checks itself and confirms when sent
- `FAQSection` — Two columns: the heading and a way to ask, then the questions
- `FeatureSplit` — Text and its picture side by side, either way round
- `FeatureTabs` — Features on one side, a picture panel that cross-fades on the other; advances on its own and pauses on hover
- `Footer` — A designed close: link columns (links, external links or plain lines), then the name sized to fill the width; `reveal` makes it a curtain the page scrolls off; `credit` ends the legal line (e.g. `<PoweredByKiln />`)
- `Hero` — A first screen: the title, one sentence, the action and a large picture
- `NewsletterSignup` — Email field with inline validation, a loading state and a success message in place
- `NotFound` — A plain way back and the places people usually meant
- `PoweredByKiln` (PoweredByKiln, KilnMark) — A small "Powered by Kiln" credit with the Kiln mark, in the colour of the text around it
- `StatsSection` — Large figures that count up once as they come into view
- `TeamGrid` — People and their roles; links rise into view on hover and stay visible on touch
- `Testimonials` — One quotation set large, then the rest in columns

### `media/`
- `AudioSpectrum` — A live frequency meter: bars read from the real sound of a file (`src`), a media element (`media` ref) or the microphone (`stream`); `bars`, `variant` (bars or mirrored), `size`, `showPeaks`, `decorative` (hides the meter from screen readers beside another player); `calm`, `reduceMotion` and `noFlashing` show one still level
- `Carousel` — Drag or flick with momentum and it settles on a slide; arrows and keys work too
- `CompareSlider` — Before and after with a handle you drag or move with the arrow keys
- `Marquee` — An endless row without a seam, which eases to a stop under the pointer
- `Masonry` — Pictures of mixed heights in columns, rising in as they scroll into view
- `MediaPlayer` — An audio player that scrubs along the track’s real waveform, with skip, playback speed and volume
- `VideoPlayer` — Chapters and frame previews on the scrubber, speed and quality that keep your place, captions, picture-in-picture, theater and full screen; `autoPlay` plays it muted while it is on screen, `loop` repeats it, `freeze` holds the picture still (for a player inside a 3D turn) while playback continues; every control switches off (`volume`, `speed`, `quality`, `pip`, `fullscreen`, `skipButtons`, `showTitle`, `keyboard`, `bigPlayButton`, `autoHideControls`), `src` replaces `renditions`, a `ref` gives play/pause/seek/setRate/setVolume/fullscreen and `video`, `useVideoTime(ref)` is the time as a motion value, `timelineSplit`, `markers`, `cues`, `showChapterTitle`, `controlsStart`/`controlsEnd` (build them with `VideoPlayerControl`), `overlay` (stays in full screen), `onKeyDown` + `shortcuts`, and events

### `menus/`
- `BottomTabBar` — Phone navigation along the bottom edge: three to five tabs, badges, 48px targets, safe-area padding
- `CommandPalette` — A keyboard-first launcher with grouped results; the highlight fades between rows; `shortcut="k"` opens it with ⌘K / Ctrl+K
- `ContextMenu` — The same menu, opened at the pointer with a right-click
- `DocsNav` — The sidebar this gallery uses: labelled sections of collapsible groups, a filter field (with an optional shortcut key), counts, and an active row whose fill fades in place
- `DropdownMenu` (MenuContent, DropdownMenu) — Actions with icons, shortcuts, ticks and a submenu
- `FlyoutNav` — Navigation with wide panels of grouped links and a featured card; hover intent, keyboard, and an accordion on phones
- `Menubar` — File, Edit, View: arrows move between menus, Down or Enter opens one
- `Navbar` (MenuToggle, Navbar) — Wordmark, links and one action; on a phone the links fold into a menu with a morphing button, while a `utility` slot (theme switch, search) stays in the bar at every width
- `SidebarNav` — Side navigation with nested groups that folds into an icon rail
- `SpotlightSearch` — A search window with categories, recent searches and a live preview of the highlighted result
- `Toolbar` — One Tab stop; arrows move between buttons and toggles, in groups with separators

### `notices/`
- `Alert` — A calm inline card; the tone lives in the icon
- `Banner` — A full-width announcement for the top of an app that slides down into the space it opens
- `ConnectionStatus` — A pill that slides in from the top when the connection drops and says Back online when it returns
- `CookieConsent` — A corner card with equal Accept and Reject; Choose opens the categories in place
- `FieldMessage` — The hint or error under a field; it slides in and the space opens smoothly
- `NotificationBell` — An unread count that rolls and bumps; the bell rings once when it goes up
- `NotificationCenter` — A bell that opens an inbox with All, Unread and Mentions; opened notices fade to read
- `SessionTimeout` — A warning before a session ends, with a countdown, Stay signed in and Sign out; speaks at 60 and 10 seconds
- `Toast` (ToastProvider, useToast) — Stacked notifications (iOS style). Wrap the app in ToastProvider, then useToast()
- `UndoBar` — “Removed X · Undo” with a ring counting down; it pauses while you hover

### `overlays/`
- `AlertDialog` — A confirmation that must be answered, with a spinner while the action runs
- `Dialog` — A modal window that grows in from 96%; on a phone it becomes a bottom sheet you can drag away
- `Drawer` — A panel from the left, right or bottom edge
- `HoverCard` — A rich preview of a person or link that stays while you read it
- `Lightbox` — A picture grows from its thumbnail to the full screen and back
- `Popover` — A small panel tied to its trigger that flips to stay on screen
- `Tooltip` — A short label on hover or keyboard focus; once one is open, its neighbours open instantly
- `TypeToConfirmDialog` — A danger confirmation whose button stays off until the person types the name of the thing

### `pickers/`
- `BookingSlots` — Length, day and time in the visitor's time zone, then details and a confirmation (`labels.available` is spoken when a day is chosen)
- `Cascader` — Pick one leaf of a tree through side-by-side columns, with arrow keys across them
- `ChipFilter` — Toggle chips for filtering, one or several at a time
- `Combobox` (Highlight, Combobox) — Type to filter a long list; matches are marked and rows glide as the list narrows (`labels.results` is spoken as the matches change)
- `DatePicker` (Calendar, DatePicker, DateRangePicker) — A calendar that slides by month, for one date or a range with presets
- `FileDropzone` — Drag files in or browse; each upload reports progress and can be retried or removed; finished and failed uploads are announced (`labels.uploadedAnnounce`, `failedAnnounce`)
- `Select` — A custom listbox: arrow keys, type to jump, a tick on the chosen row
- `SignaturePad` — Smooth strokes that follow pressure and speed, with undo, clear and PNG export
- `TagInput` — Several values in one field; adding, removing and marking a tag are announced (`labels.added`, `removed`, `armed`)
- `TimePicker` (TimeWheels, TimePicker) — Two scroll-snapping wheels, driven by native scrolling
- `TransferList` — Two listboxes with move buttons, filters and multi-select

### `primitives/`
- `AspectImage` — A picture that holds its space, shows a blurred preview, then fades in sharp
- `ScrollArea` — An overlay scrollbar that fades in while you scroll, plus thin token-coloured native scrollbars everywhere
- `Separator` — A line between things, drawn in from the centre, with or without a label
- `Colorway` — One part of a page in its own colours: pass a ground, an ink and an accent (or a whole colorway), and every component inside follows
- `ColorwayPicker` — Swatches that recolour the page (ThemeProvider's `colorways`) or anything you handle; the new colours spread like ink from the swatch
- `ThemeToggle` (ThemeToggle, ThemeSwitcher) — Switches light and dark; the new theme spreads like ink from the button

### `status/`
- `Badge` — Short statuses and counts, and a presence dot that breathes when something is live
- `Countdown` — Time left to a date in a grid; digits cross-fade in place, screen readers hear one label
- `EmptyState` — What a page shows when it has nothing yet, and the one thing to do next
- `Meter` — How much of a limit is used, split by kind, turning amber then red as it fills; the state is spoken as a word (`labels.nearlyFull`, `full`) and shown under `colourSafe`
- `MultiStepLoader` — A checklist that completes itself, with a line filling down as it goes
- `Progress` — Fills on a spring when the amount is known; runs a band when it isn’t
- `ProgressRing` — A circular gauge whose arc and number move on the same spring
- `Skeleton` (Skeleton, SkeletonText) — Placeholders that hold the shape of content still loading, then cross-fade to it
- `Spinner` — Four ways to say “working”, all following the text colour
- `StatusDot` — Presence dot: online, busy, away, offline, optional pulse and label

### `tables/`
- `ComparisonTable` — Plans across, features down, with the plan names held at the top as you scroll
- `DataGrid` — Filter, sort, choose columns, change density, page through and act on a selection
- `InfiniteFeed` — Loads the next page as you near the end, with skeleton rows and no jump in scroll position
- `Table` (Table, TickBox, `useRowFlip`) — Sortable, selectable rows that glide to their new order; the header stays put while the body scrolls. `useRowFlip(body, order, skip?)` is exported for your own tables; pass `skip` (true under `calm` or `reduceMotion`) to make rows jump instead of glide
- `VirtualList` — 10,000 rows of mixed heights with sticky group headers; only what is near the viewport is drawn

### `text-effects/`
- `ScrambleText` — A Matrix-style decode on view or hover, letter cells fixed so the line never shifts
- `ScrollWords` — A paragraph that lights up word by word as you scroll; nothing moves, so nothing reflows
- `TextAnimate` — Headlines that arrive word by word or letter by letter as they come into view
- `Typewriter` — Phrases typed and deleted in turn, with a real caret that blinks only when idle
- `WordRotate` — One word swapping in place; the cell is as wide as the longest, so nothing reflows

### `text-input/`
- `caret` — Caret-preserving helpers for inputs that reformat as you type; not a component
- `CurrencyInput` — Money formatted for the locale as you type; stored in minor units
- `MaskedInput` — Formats as you type (phone, plate, card) and keeps the caret in place
- `MentionsTextarea` — Type @ to suggest people; picked names become tokens
- `NumberField` — A stepper whose digits roll; hold a button to count quickly, or type a number
- `OTPInput` — Six boxes on one real input, so paste and SMS autofill work
- `PasswordField` — Show and hide, plus a strength meter and the rules it is measured against
- `PhoneInput` (COUNTRIES, PhoneInput) — A searchable country code and a number that formats as you type, with the caret kept in place
- `PlaceholderInput` — Example questions cycle while empty; sent text drifts up and dissolves
- `RichTextEditor` — A light editor with a toolbar, shortcuts, markdown shortcuts and clean HTML out
- `SearchField` — A rounded search box with a shortcut hint at rest and a clear button once typed in
- `Textarea` — Grows smoothly with its text and counts characters against a limit
- `TextField` — Label above, hint below; errors arrive with a small shake, and a clear button appears once there is text

### `wayfinding/`
- `Accordion` — Questions that open to their answers with a smooth change of height
- `BackToTop` — Appears once you have scrolled; its ring fills with your progress down the page
- `Breadcrumbs` — Where you are
- `Pagination` — Pages with gaps; the current page’s fill fades in place, and on a phone it becomes “6 of 24”
- `ScrollCheckpoints` — A tick for each part of a long page, the current one longer; hover or focus to preview a part, click to travel there through the page's own scroll
- `ScrollHint` — The invitation at the foot of a first screen: a line and a nudging arrow that scrolls on when pressed
- `ScrollProgress` — How far down you have read: a thin bar, or `variant="ring"` with the percentage; smoothed so it never jumps
- `Stepper` — Progress through a flow; the line fills as each step is finished
- `TableOfContents` — The headings of a long article with the current one marked as you scroll (`aria-current`)
- `Tabs` — A line or a fill fades onto the chosen tab; panels slide in from the side you moved towards

### `workspace/`
- `CalendarMonth` — A month of events with a day agenda; months and days slide the way you move
- `FileManager` — Grid or list, breadcrumbs, Shift and Ctrl/Cmd selection, drag onto folders, rename in place, a context menu
- `FilterBar` — Search, filter chips with their own editors, a sort menu and saved views
- `GanttChart` — Task bars over dates with dependency arrows and a line for today; hover a task to bring its chain forward
- `KanbanBoard` — Drag cards within and between columns, or move them from each card’s menu
- `NotificationPreferences` — Events against channels, with select-all for each row and column; cards on a phone
- `ResizablePanels` — Split panes with a draggable divider: arrow keys, limits, and a double-click to reset
- `SortableList` — Reorder by dragging a handle, or focus the handle and use the arrow keys
- `TreeView` — A file explorer with the full keyboard model of a tree; folders open with a smooth change of height
- `WeekCalendar` — Events on a time grid, overlapping ones side by side, a line for now; one day at a time on phones

Shared helpers (imported by many, not components): `components/shared/` has `Anchored` (floating panel behind Select, menus, pickers), `Field` (label, hint, error wrapper), `useLoop` (compositor loops that pause off-screen, `usePrefersReducedMotion`, `useOnScreen`; all instances share one observer), `useOverlay` (portal, scroll lock, focus trap, Esc layer stack).

## 3. Copy a single component into a project

Take the component file plus every local file it imports, transitively, keeping the folder layout (relative imports like `../../cn` depend on it). Always also have `cn.ts`, `motion.ts`, `feel.tsx`, `a11y.tsx`, `controllable.ts`, `theme.tsx`, `colorway.ts`, `tokens.css`, `kiln.css` once. Run from the project root; replace the path with the component's:

```bash
deps(){ for r in $(grep -ohE 'from "\.[^"]+"' "$1" | cut -d'"' -f2); do p=$(realpath -m "$(dirname "$1")/$r"); for e in .tsx .ts ""; do [ -f "$p$e" ] && { grep -qx "$p$e" "$K" || { echo "$p$e" | tee -a "$K"; deps "$p$e"; }; break; }; done; done; }
K=$(mktemp); deps src/kiln/components/tables/DataGrid.tsx; rm "$K"
```

It prints every local dependency (not the file itself). Copy those into the same relative locations in the target project. Components also import `motion/react` and `lucide-react`; install them.

## 4. Usage rules

1. **Use existing components first.** Search section 2 before writing UI. A page is made of Kiln components plus layout classes.
2. **Compose, don't fork.** Build a variant by wrapping (`<Card><Stat/><Sparkline/></Card>`) and passing `className`/slot classNames. Edit a component file only to fix a bug or add a prop everyone benefits from. Never copy one to `MyButton.tsx`.
3. **Size and width.** Controls take `size="sm" | "md" | "lg"` (32/40/48px, default `md`). Never set `h-*` or `text-*` on a control; use `size`. Inputs, Select, Tabs, Slider, Progress fill their container; set a width on the root: `className="w-[240px]"` (`containerClassName` on TextField and Textarea). Pixel-measured things take numbers: `<Avatar size={64}/>`, `<Spinner size={32}/>`.
4. **`className` lands on the root** (on the `<input>` for TextField/Textarea). Slots: TextField `containerClassName` and `boxClassName`; Textarea `containerClassName`; Select `triggerClassName`; Tabs `listClassName`. `cn` does not dedupe: to beat a built-in value, use `size`, or Tailwind's important modifier (`h-14!`).
5. **Tokens only, never hard-coded colours.** No hex, no `bg-white`, `text-gray-*`, `bg-black`, `border-neutral-*`, no `dark:` overrides for colour. Token utilities switch with the theme by themselves:

   | Use | Utilities |
   | --- | --- |
   | Page, cards, wells | `bg-ground`, `bg-surface`, `bg-raised` (inputs at rest, hovered rows), `bg-active` (pressed/selected neutral), `bg-elevated` (pill or thumb rising out of a `bg-raised` track) |
   | Inverse and tracks | `bg-inverse text-on-inverse` (tooltips, inverse banner, footer; with `ring-1 ring-inset ring-inverse-ring` for the dark hairline), `bg-track` (groove a segmented pill slides in), `ring-1 ring-float-ring` (dark hairline on dialogs, drawers, toasts) |
   | Text | `text-ink`, `text-muted`, `text-faint` (placeholder, disabled) |
   | Borders | `border-line` (cards), `border-line-strong` (form controls), `divide-line` |
   | Filled controls | `bg-btn-primary text-btn-primary-ink`, `bg-btn-secondary text-btn-secondary-ink`, `bg-btn-danger text-btn-danger-ink` (each has `-hover`) |
   | Accent | `text-accent`, `ring-accent`, `bg-accent-soft` (tint behind selected things). Accent is for links, rings, dots, underlines: not a large fill (it is pale in dark mode) |
   | Signals | `text-positive`/`bg-positive-soft`, `negative`, `warning`, `info` |
   | Shape and depth | `rounded-control` (buttons, inputs), `rounded-card`, `rounded-sheet`, `shadow-float` (only floating things: menus, dialogs, toasts; nothing at rest), `bg-scrim` |
   | Helpers | `tabular` (tabular numbers), `k-fill` (width 100%), `k-ctl-sm|md|lg` (control height and text size) |

   Surface nesting: card `bg-surface` on page `bg-ground`; things on a `bg-raised` well use `bg-surface`; never raised-on-raised.
6. **Change colours only in `tokens.css`** (`:root` for light, `.dark` for dark), **or through colorways** (`ThemeProvider` `colorways`, `<Colorway>`), which derive every token from a few colours. Never override tokens in a component, in `index.css`, or with inline styles. To restyle every button, edit the `--k-btn-*` tokens.
7. **State: controlled or uncontrolled.** Leave out the value prop to let the component keep state (`defaultChecked`, `defaultValue`, `defaultOpen`, `defaultPage`, ...). Pass the value prop plus handler to own it. Every input works both ways; overlays are always controlled, and whole flows (AuthForms, CheckoutForm, OnboardingWizard, BookingSlots, FileManager and similar) keep their own state and report through a callback. The full lists are in `docs/API.md`. Names: `value`/`onChange(value)`; `checked`/`onCheckedChange`; `pressed`/`onPressedChange`; `open`/`onOpenChange`; `page`/`onChange`. Text inputs also keep native `onChange(event)` and add `onValueChange(text)`. Do not mix (a `value` without a handler freezes the component). Use `useControllable(value, default, onChange)` from `controllable.ts` in your own stateful components.
8. **Accessibility.** Give every control a visible `label`, or an `aria-label` (required on `IconButton` and icon-only `ToggleButton`). Pair `error` with the field (it sets `aria-invalid`). Everything must work from the keyboard (Tab, Enter/Space, arrows, Esc); keep the focus ring (never `outline-none` without a replacement). Dialogs need a `title`. Use real `<button>` and `<a>`, not clickable `<div>`s. Images need `alt`.
9. **Every link and button does something real.** Open a Dialog or Sheet, show a toast, change state, navigate to a real route, or link to a real URL with `target="_blank" rel="noreferrer"`. No `href="#"`, no empty `onClick`, no dead buttons.
10. **Icons** come from `lucide-react`, passed to `leading`, `trailing` or `icon` props. Never edit a component's source to change an icon it draws itself (a close X, a chevron, a tone icon, a star): pass `icons={{ close: <Cross /> }}` (`Partial<XIcons>`, defaults exported as `xIcons`). A dedicated `icon`/`leading`/`trailing` prop wins over `icons`. Any element works; it is sized and coloured by the component's wrapper, so don't pass size props. Full list in `docs/API.md`, section 8. The theme toggle's sun and moon is the one exception (an animated morph).

### Feel props (every component, all on by default)

`pressFeedback` (bool or number), `successPulse`, `iconBlur`, `rubberBand` (bool or number), `hitArea`, `quiet` (off by default), `primaryColor`, `secondaryColor`, `scale` (`"dynamic"` | `"static"` | number). Write one only to change it. They inherit: on a `Card` they reach everything inside. `<Feel …>` sets them for a part of a page, `<FeelProvider …>` for all of it (both in `feel.tsx`).

- **Async buttons:** `<Button onClick={save}>` where `save` returns a promise. Don't write `loading` state, a tick or a success toast; the button does it. `successPulse={false}` if the action closes its container.
- **Colour one component:** `primaryColor="#0f766e"`, not `className` colours.
- **Bigger control:** set its height; text and icons follow and stay inside. `scale="static"` to size them yourself. Cards, charts and sections keep the page's text size and rearrange by the width of their own box.
- **Bigger whole:** `scale={1.25}` is a multiplier, not px, and a maximum: it stops where something would leave its box.
- **Your own scroll area:** add `className="k-scroll"` for the rubber band.
- **Skeletons** only while really loading; prefer `{...prefetchProps(key, load)}` on the link so none is needed.
- **One loud action per area;** mark the rest `variant="secondary"` or `quiet`.

## 5. Motion rules

Import presets from `kiln/motion.ts`; do not write spring numbers.

| Preset | Use for |
| --- | --- |
| `springSoft` (= `spring`) | Default for almost everything: surfaces, panels, lists, entrances |
| `springFirm` | Things that rest against an edge: switch thumbs, slider handles, drawers. Zero overshoot |
| `springSnappy` | Tiny marks: tick, chevron, icon swap. Zero overshoot |
| `springBouncy` | Deliberate rewards only (a rating star). Rare |
| `fade` | Opacity-only changes |
| `press` | `whileTap` for your own Motion elements. Buttons in Kiln components press by themselves; don't add it to them |

Also `springLand` (typed character landing), `easeOut`/`easeInOut` (tween curves), `popVariants` (menu entrance), `staggerParent`/`staggerChild`.

- Animate **`transform` and `opacity` only** (`x`, `y`, `scale`, `rotate`, `opacity`). Never tween `width`, `height`, `top`, `left`, `margin`, `padding`. One-off height fold on a single element (accordion, alert dismiss) is the only exception.
- **Nothing grows from 0:** entrances start at `scale: 0.97`.
- **Icon swaps use `k-swap`** (two children of one grid cell, `data-on` on the visible one), never a hand-written fade.
- **No `filter: blur()` in motion** (repainted every frame). `k-swap` and existing presets that blur do so on one small element only; don't add blur elsewhere.
- **Never animate `x` and `width` of the same element together** (two engines desync and stutter). Scale a full-size element with `scaleX` from `transformOrigin` instead.
- **Selection and hover indicators never travel.** A highlight, pill, ring, underline or tab marker belongs to each item and fades out on the old one and in on the new (`animate={{ opacity: on ? 1 : 0 }}`, `transition={fade}`, `initial={false}`, `pointer-events-none`). Content sits above it with `relative z-[1]`. Things that physically move (switch thumbs, slider handles, carousels, drawers, drag and drop) still travel.
- `layoutId` is only for shared-element morphs (a card opening into its detail view, a lightbox). Never for indicators.
- **Swaps share one cell**: put both versions in `grid [&>*]:[grid-area:1/1]` and cross-fade. No `AnimatePresence mode="popLayout"` inside a centring flex or grid.
- **Hover belongs to a stable container**, not to children with gaps between them or that move. Compute the hovered item from the pointer over the container, or hold the last one until the pointer leaves.
- **Nothing hoverable shifts under the pointer.** A hover that expands or fans out must keep the pointer inside the hover zone (pad the stable parent).
- **Low-end devices**: `useMotionTier()` (from `motion.ts`) is `"full"` or `"lite"`, detected by itself from device memory, CPU cores, Save-Data and one short frame-rate probe. In `"lite"` the few effects that can't be made cheap swap for a cheaper equivalent with the same curve and timing (SidebarNav folds by a clip instead of a width glide; Button and OTPInput skip their blur). Force it for part of an app with `<MotionTierProvider tier="full" | "lite">`. A new effect that animates layout or blur checks the tier the same way.
- **Reduced motion**: `MotionConfig reducedMotion="user"` at the root handles Motion. For CSS animations add `motion-reduce:` variants. Keep `MotionConfig` in place.
- **Hold 60fps in real use** (scroll, hover, drag), not just in a demo. Pointer-follow effects write motion values (`useMotionValue`, `useSpring`), never React state on every `pointermove`.
- No overshoot against an edge. State marks (radio dot, checkbox fill, tick) fade, they don't scale around.

## 6. Do / Don't

```tsx
// Colour
<div className="bg-white text-gray-900 border-gray-200">        // Don't
<div className="bg-surface text-ink border-line">               // Do

<button className="bg-blue-600 text-white rounded">Save</button> // Don't
<Button>Save</Button>                                            // Do (bg-btn-primary)

// Sizing
<Button className="h-12 text-base px-6">Go</Button>             // Don't
<Button size="lg">Go</Button>                                    // Do

// Fork vs compose
// Don't: copy Card.tsx to FancyCard.tsx and edit it
<Card className="bg-raised"><Stat ... /></Card>                  // Do

// Springs
transition={{ type: "spring", stiffness: 300, damping: 20 }}     // Don't
transition={springSoft}                                          // Do (import from kiln/motion)

// Animated size
<motion.div animate={{ width: `${pct}%` }} />                    // Don't
<motion.div className="origin-left w-full" animate={{ scaleX: pct / 100 }} transition={springFirm} />  // Do

// Moving indicator
<motion.span layoutId="tab-pill" className="absolute inset-0 bg-elevated" />        // Don't (travels)
<motion.span className="pointer-events-none absolute inset-0 rounded-control bg-elevated"
  initial={false} animate={{ opacity: active ? 1 : 0 }} transition={fade} />          // Do (one per item)

// Dead controls
<a href="#">Pricing</a>   <Button onClick={() => {}}>Save</Button>  // Don't
<Button onClick={() => toast({ title: "Saved", variant: "success" })}>Save</Button>   // Do

// Icon-only control
<IconButton icon={<Trash2 />} />                                  // Don't (no name)
<IconButton icon={<Trash2 />} aria-label="Delete" />              // Do

// State
<Switch checked={on} />                                           // Don't (frozen)
<Switch checked={on} onCheckedChange={setOn} />  or  <Switch defaultChecked />   // Do
```

## 7. Copy tone

Placeholder and demo copy is fun and cult-classic: Star Wars, The Lord of the Rings, Transformers, Back to the Future, Ghostbusters, The Matrix, Jurassic Park, Indiana Jones, Alien, Blade Runner. Names, button labels, toasts, table rows: "Engage hyperdrive", "Follow the white rabbit", "Cross the streams". Keep data shapes realistic (prices, dates, counts add up). Quotes are real lines, kept short: one or two sentences each. Long speeches and lyrics get a model's output stopped by its content filter, so string several short lines together instead. Real product copy the user supplied is never replaced.

## 8. Media

Any image, video or audio must be free to use: CC0, public domain, Unsplash licence or CC BY. CC BY needs a full credit line (title, creator, licence, source link, and "modified: resized / trimmed" when changed) next to the media and in the project's credits file. Never hotlink or use unlicensed pictures.

## 9. Add a new component

Only when nothing in section 2 fits, even composed.

1. **Location**: `kiln/components/<folder>/<Name>.tsx`, one component per file, PascalCase, in the folder whose purpose matches (section 2). Shared helper used by several folders goes in `components/shared/`.
2. **Feel**: type the props `& FeelProps`, start with `const [{ …props }, feel] = useFeelProps(kilnProps)` and call `useA11yProps(accessibilityFeatures, feel, FIT)`, where FIT is `CONTROL_FIT` (or `{ height: 40 }` when the height is fixed); leave it out for anything that is not a control; if the root has its own ref, `ref={joinRefs(rootProps.ref, ref)}` after the spread. Scroll areas get `k-scroll`.
   **Imports**: `cn` from `../../cn`, presets from `../../motion`, `Size` and `useControllable` from `../../controllable`. Other Kiln components by relative path. Nothing outside `kiln/`.
3. **Props**: export a typed `NameProps`; one-line JSDoc on the component and on every non-obvious prop; a default for every prop it can guess. Stateful: controllable via `useControllable` with the names in rule 7. A control takes `size?: Size` (default `md`) using `k-ctl-sm|md|lg`. `className` goes on the root (appended after the component's own classes); spread `...rest` onto the root element and `forwardRef` when it renders one meaningful element. Optional `label`/`aria-label` as in rule 8.
4. **Both themes**: tokens only, check light and dark. Floating things get `shadow-float`; nothing else has a shadow.
5. **Accessibility is required, not optional.** Every new component ships with it, the same day: roles, labels, focus-visible, arrows/Enter/Esc as the pattern requires; an `accessibilityFeatures` prop read with `useA11yProps` (spread `rootProps` on the root); and it honours every feature in section 10 that applies to what it does (anything that moves on its own: `calm`, `reduceMotion`, `noFlashing`; lines and marks: `highContrast`; colour that carries meaning: `colourSafe`; timers: `extendedTime`). Purely visual parts that repeat what other controls say are `aria-hidden` (or offer a `decorative` prop). Add its entry to `src/gallery/a11y-meta/` for the gallery's accessibility view. A component is not done without these.
6. **Motion**: follow section 5, `springSoft` by default.
7. **Verify**: `npx tsc --noEmit` clean, look at it in a browser in light and dark, at 390px width, and keyboard through it.

## 10. Accessibility

Two layers, merged by union (booleans OR, `textScale` max). A developer can add support, never take away what a person chose.

- **The person's choices**: `AccessibilityMenu` (profiles plus fine-tune switches), saved to localStorage (`kiln-a11y`) and applied page-wide. System settings (`prefers-reduced-motion`, `prefers-contrast: more`, `forced-colors`) are read too.
- **The developer's choices**: the `accessibilityFeatures` prop on one component, or `<AccessibilityScope features=...>` round a subtree.

**Setup.** `import { AccessibilityProvider } from "./kiln/a11y"`, inside `ThemeProvider`, around `MotionConfig` or replacing it (the provider renders its own `MotionConfig` with `reducedMotion` set from the features). It writes `data-k-*` attributes and `--k-text-scale` on `<html>`; one set of rules at the end of `kiln.css` answers them. Without a provider `useA11y()` falls back to system settings, so copied-in components never crash. `AccessibilityMenu` and `useA11ySettings` need the provider and throw a clear error without it.

```tsx
<AccessibilityProvider>            {/* storageKey="kiln-a11y" by default; false to not persist */}
  <SkipLink />                      {/* first thing in the page; target id="main" */}
  <header><AccessibilityMenu /></header>
  <main id="main">...</main>
</AccessibilityProvider>
```

**`accessibilityFeatures`** is on every component. Value: `"all"`, `"none"`, one profile (`"adhd"`), a list of profiles, or a partial feature object (`{ calm: true, textScale: 1.25 }`). `<AccessibilityScope features="vestibular">` applies the same to everything inside. Inside a component, read it with `useA11yProps(prop)`: `{ a11y, rootProps }`; spread `rootProps` on the root element.

| Profile | Features it turns on |
| --- | --- |
| `low-vision` | highContrast, strongFocus, largeTargets, textScale 1.25 |
| `colour-blind` | colourSafe |
| `screen-reader` | screenReaderHints |
| `vestibular` | reduceMotion |
| `photosensitive` | noFlashing, reduceMotion |
| `motor` | largeTargets, extendedTime |
| `adhd` | calm, reduceMotion |
| `dyslexia` | readableFont, textSpacing |
| `cognitive` | calm, extendedTime, textSpacing |
| `deaf` | captions |
| `"all"` | every feature, textScale 1.25 |

| Feature | Effect |
| --- | --- |
| `reduceMotion` | No parallax, tilt, magnetic or drift; Motion `reducedMotion="always"`; `motion-reduce:` utilities fire |
| `noFlashing` | Nothing blinks or scrambles faster than 3 per second; scramble shows the final text |
| `calm` | Nothing moves on its own: autoplay off, loops paused, rotating text holds, pulses and shimmer off |
| `highContrast` | Muted text becomes ink, stronger lines, solid control borders |
| `strongFocus` | 3px solid accent outline, 2px offset |
| `textScale` | 1, 1.125, 1.25 or 1.5 |
| `readableFont`, `textSpacing` | Atkinson Hyperlegible stack (no download); WCAG 1.4.12 spacing |
| `largeTargets` | Every control at least 44px |
| `colourSafe` | Never colour alone: chart patterns and marker shapes, Okabe-Ito palette, status icons |
| `extendedTime` | No auto-dismiss, timers x3, hold-to-confirm becomes press then confirm |
| `screenReaderHints` | Extra descriptions, chart data tables shown, fuller announcements |
| `captions` | Media starts with captions on |

**Helpers.** `announce(message, "polite" | "assertive")` (or `useAnnounce()`) speaks through a hidden live region, with no provider and no focus move. `SkipLink` (`href="#main"`) is hidden until focused. `VisuallyHidden` (`as`, `focusable`) hides text from the screen only. `usePrefersReducedMotion()` in `shared/useLoop.ts` already includes the in-app setting. `k-hit` grows a small control's hit area.

**Rules when you build with Kiln.** Never hide meaning in colour alone; give anything that moves on its own a pause control and make it honour `calm`; give anything with a time limit a way to extend it (`extendedTime`); keep text sizes in rem so the text scale works.
