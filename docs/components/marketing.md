# Marketing

Sections for a public site: heroes, features, stats, pricing calls, FAQs, testimonials, blogs and footers.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Hero

A first screen: the title, one sentence, the action and a large picture. A first screen: title, one sentence, the action, and a large picture.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. It waits until it is on screen before it starts.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion
- Light and dark, and every colorway

### `Hero`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `lead` (required) | `ReactNode` |  | The sentence under the title. |
| `actions` | `ReactNode` |  | Buttons for this part. |
| `image` (required) | `{ src: string; alt: string; width: number; height: number }` |  | The picture. |
| `aside` | `ReactNode` |  | A short fact set under the actions: opening hours, a price, a date. |
| `headingLevel` | `1 \| 2` | `1` | Use 2 when the hero is not the page's first screen. |

Source: [`src/kiln/components/marketing/Hero.tsx`](../../src/kiln/components/marketing/Hero.tsx)

## Feature section

Text and its picture side by side, either way round. A section of text beside its picture. The picture eases sideways into place.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. It waits until it is on screen before it starts.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion
- Light and dark, and every colorway

### `FeatureSplit`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `body` (required) | `ReactNode` |  | Text under the title. |
| `points` | `{ title: string; text: string }[]` |  | Short points under the text, each with a title. |
| `image` (required) | `{ src: string; alt: string; width: number; height: number }` |  | The picture. |
| `reverse` | `boolean` |  | Put the picture on the left. |

Source: [`src/kiln/components/marketing/FeatureSplit.tsx`](../../src/kiln/components/marketing/FeatureSplit.tsx)

## Bento grid

Tiles of different sizes, each with a small live picture; reflows to two columns and then one.

**How it works.** Tiles span columns with CSS grid and reflow by the width of the grid, not of the screen.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Light and dark, and every colorway

### `BentoGrid`

A six-column grid that tiles take spans of; one column on phones, three on tablets.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What goes inside. |

### `BentoTile`

One tile of a BentoGrid: title, body and an optional visual. `span` sets how many columns it takes.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `string` |  | Its heading. |
| `body` (required) | `string` |  | Text under the title. |
| `visual` (required) | `ReactNode` |  | The live picture at the top of the tile. |
| `span` | `string` | `"@4xl:col-span-2"` | Span classes for the wide layout, e.g. "@4xl:col-span-4 @4xl:row-span-2". |

Source: [`src/kiln/components/marketing/BentoGrid.tsx`](../../src/kiln/components/marketing/BentoGrid.tsx)

## Feature tabs

Features on one side, a picture panel that cross-fades on the other; advances on its own and pauses on hover. A list of features beside one picture panel. The panel cross-fades to the chosen feature; it advances on its own, with a progress bar that pauses while the pointer or focus is inside, and stops for good once someone picks.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Pointer and scroll movement goes through motion values, so following it causes no React render. It waits until it is on screen before it starts.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: reduced motion, calm
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ↑ ↓ ← → | Move between features |
| Tab | Leave the tab list |

### `FeatureTabs`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `features` (required) | `Feature[]` |  | The features, each with its text and picture. |
| `value` | `number` |  | Controlled index of the chosen feature. Leave out to let the tabs keep their own. |
| `defaultValue` | `number` | `0` | Where the uncontrolled tabs start. Default 0. |
| `onChange` | `(index: number) => void` |  | Called with the new index, whether picked or auto-advanced, controlled or not. |
| `interval` | `number` | `6` | Seconds each feature stays before the next one. 0 turns auto-advance off. |

Source: [`src/kiln/components/marketing/FeatureTabs.tsx`](../../src/kiln/components/marketing/FeatureTabs.tsx)

## Stats section

Large figures that count up once as they come into view. A heading and a row of large figures.

**How it works.** Dates and numbers are formatted by the browser's `Intl`. It waits until it is on screen before it starts.

**Supports**

- Any `locale` for dates and numbers
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion, no flashing
- Light and dark, and every colorway

### `StatsSection`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `stats` (required) | `StatItem[]` |  | The figures, each with a label. |
| `locale` | `string` |  | BCP 47 locale for number formatting. Default "en-GB". |

Source: [`src/kiln/components/marketing/StatsSection.tsx`](../../src/kiln/components/marketing/StatsSection.tsx)

## Call to action

The closing ask: a field of colour, or a split with a picture. The closing call to action of a page.

**How it works.** It is layout and type only, coloured by tokens.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Light and dark, and every colorway

### `CTASection`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `body` | `ReactNode` |  | Text under the title. |
| `primary` (required) | `{ label: string; href: string }` |  | The main action. Rendered as a link styled for the variant. |
| `secondary` | `{ label: string; href: string }` |  | A quieter second link. |
| `variant` | `"field" \| "split"` | `"field"` | field: a whole block of the brand's fill, centred. split: text left, actions right, on a quiet ground. |
| `aside` | `ReactNode` |  | A picture beside the text in the split variant. |

Source: [`src/kiln/components/marketing/CTASection.tsx`](../../src/kiln/components/marketing/CTASection.tsx)

## Newsletter sign-up

Email field with inline validation, a loading state and a success message in place. Email sign-up with inline validation and a success state that replaces the form in place.

**How it works.** Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter | Subscribe |

### `NewsletterSignup`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `onSubscribe` | `(email: string) => Promise<void>` | `() => wait(900)` | Resolve to subscribe; reject with an Error to show its message. |
| `fineprint` | `ReactNode` |  | Shown under the field. |
| `success` | `{ title: ReactNode; body?: ReactNode }` |  | What replaces the form once someone has signed up. |
| `variant` | `"inline" \| "card"` | `"inline"` | inline: text beside the form. card: stacked on its own panel. |

Source: [`src/kiln/components/marketing/NewsletterSignup.tsx`](../../src/kiln/components/marketing/NewsletterSignup.tsx)

## Contact section

Offices beside a short form that checks itself and confirms when sent. Offices on one side, a short form on the other. Errors show once you try to send.

**How it works.** Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Text and icons that follow its height (`scale`)
- A layout that follows its own box, not the window
- Accessibility: screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter | Send, from any field except the message |

### `ContactSection`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `offices` (required) | `Office[]` |  | Your offices, with address and phone. |
| `topics` (required) | `{ value: string; label: string }[]` |  | What a message can be about. |
| `onSend` | `(v: ContactValues) => Promise<void>` | `() => wait(1000)` | Resolve when sent; reject with an Error to show its message. |

Source: [`src/kiln/components/marketing/ContactSection.tsx`](../../src/kiln/components/marketing/ContactSection.tsx)

## Team grid

People and their roles; links rise into view on hover and stay visible on touch. People with their roles. Each portrait is a tinted tile with initials, so the grid needs no photographs. Links rise into view on hover or focus, and are always shown on touch screens.

**How it works.** A CSS grid of people; the links show on hover, on focus, and always on touch.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Light and dark, and every colorway

### `TeamGrid`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `people` (required) | `TeamMember[]` |  | The people to show. |

Source: [`src/kiln/components/marketing/TeamGrid.tsx`](../../src/kiln/components/marketing/TeamGrid.tsx)

## FAQ section

Two columns: the heading and a way to ask, then the questions. Questions on the right, the heading and a way to ask more on the left.

**How it works.** The questions are Kiln's Accordion, beside a heading that stays put.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter or Space | Open or close a question |
| ↑ ↓ | Move between questions |

### `FAQSection`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `footer` | `ReactNode` |  | Shown under the description, e.g. a contact link. |
| `items` (required) | `AccordionItem[]` |  | What to show, in order. |

Source: [`src/kiln/components/marketing/FAQSection.tsx`](../../src/kiln/components/marketing/FAQSection.tsx)

## Testimonials

One quotation set large, then the rest in columns. One quotation set large, then the rest in columns.

**How it works.** Quotes are dealt into columns of even height, the same in every browser.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Light and dark, and every colorway

### `Testimonials`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `items` (required) | `Testimonial[]` |  | The first one is set large; the rest fill columns below it. |

Source: [`src/kiln/components/marketing/Testimonials.tsx`](../../src/kiln/components/marketing/Testimonials.tsx)

## Blog list

Articles with cover, category, reading time and author. A grid of articles: cover, category, title, a line of summary and the author.

**How it works.** Each article is one link with its picture, so the whole card can be pressed.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Light and dark, and every colorway

### `BlogList`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `posts` (required) | `BlogPost[]` |  | The articles, in order. |

Source: [`src/kiln/components/marketing/BlogList.tsx`](../../src/kiln/components/marketing/BlogList.tsx)

## Changelog

Releases with what is new, improved and fixed, a filter by kind, and older releases behind a button. Reads a CHANGELOG.md too. Releases, newest first. The version and date sit in their own column on wide screens. Optionally a filter narrows every release to one kind of change, older releases wait behind a button, and each release gets an anchor. Strings may carry `code`, **bold** and links, so a CHANGELOG.md read with `parseChangelog` renders as written.

**How it works.** It renders data, and `parseChangelog` turns a CHANGELOG.md into that data.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: colour-safe
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move to the filter, then to the older-releases button |
| Enter or Space | Choose a filter or show older releases |

### `Changelog`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `releases` (required) | `Release[]` |  | Newest first. Write them by hand, or read a CHANGELOG.md with `parseChangelog`. |
| `filter` | `boolean` | `false` | Chips above the list that narrow every release to one kind of change. Default false. |
| `initialCount` | `number` |  | How many releases show before a "Show older" button. Default: all. |
| `markLatest` | `boolean` | `false` | Badge the newest released version. Default false. |
| `idPrefix` | `string` |  | Give each release an anchor id, `${idPrefix}${version}`, for links to one release. Leave out for none. |
| `formatDate` | `(date: string) => string` |  | Format each date (e.g. ISO dates from `parseChangelog`). Default: shown as given. |
| `cardClassName` | `string` |  | Classes for each release's card, e.g. `bg-raised!` when the list sits on a surface (`!` to beat the default fill). |

Source: [`src/kiln/components/marketing/Changelog.tsx`](../../src/kiln/components/marketing/Changelog.tsx)

## Page and section headings

Titles with facts, actions and tabs, for the top of a page or a section.

**How it works.** Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Three sizes: sm, md and lg
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ← → | Move between tabs |
| Home or End | First or last tab |

### `HeadingTabs`

Link-style tabs under a heading. Each tab owns its underline, which fades in and out.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `HeadingTab[]` |  | What to show, in order. |
| `value` (required) | `string` |  | The value. Pass it to control the component. |
| `onChange` (required) | `(id: string) => void` |  | Called with the new value. |
| `label` (required) | `string` |  | Visible label, and its name for screen readers. |

### `SectionHeading`

A section's title with a line of description, optional actions and tabs.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `description` | `ReactNode` |  | A line under the title. |
| `actions` | `ReactNode` |  | Buttons for this part. |
| `tabs` | `TabsProp` |  | Tabs under the heading: the same props as `Tabs`. |
| `align` | `"start" \| "center"` | `"start"` | Centre one heading on a page at most. |
| `as` | `"h1" \| "h2" \| "h3"` | `"h2"` | The element to render. |
| `size` | `"md" \| "lg"` | `"md"` | How big it is. |

### `PageHeading`

The top of an app or content page: title, facts about it, actions and tabs.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | Its heading. |
| `above` | `ReactNode` |  | A trail above the title, e.g. &lt;Breadcrumbs/>. |
| `meta` | `PageMeta[]` |  | Small details beside or under the title. |
| `actions` | `ReactNode` |  | Buttons for this part. |
| `tabs` | `TabsProp` |  | Tabs under the heading: the same props as `Tabs`. |
| `leading` | `ReactNode` |  | A picture or avatar before the title. |

Source: [`src/kiln/components/app-shells/PageHeading.tsx`](../../src/kiln/components/app-shells/PageHeading.tsx)

## 404 page

A plain way back and the places people usually meant. A 404 block: the code set large, a plain sentence, a way back, and likely destinations.

**How it works.** It is layout and links only.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Light and dark, and every colorway

### `NotFound`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `code` | `string` | `"404"` | The large code, e.g. `"404"`. |
| `title` (required) | `ReactNode` |  | Its heading. |
| `body` | `ReactNode` |  | Text under the title. |
| `actions` | `ReactNode` |  | Buttons for this part. |
| `suggestions` | `{ label: string; description?: string; href: string }[]` |  | Places people usually look for instead. |

Source: [`src/kiln/components/marketing/NotFound.tsx`](../../src/kiln/components/marketing/NotFound.tsx)

## Footer

A designed close: link columns, then the name sized to fill the width; `reveal` makes it a curtain the page lifts off. A designed close: link columns, then the name returns at full width. Can sit under the page as a curtain.

**How it works.** It waits until it is on screen before it starts.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: high contrast, calm, reduced motion
- Light and dark, and every colorway

### `Footer`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `name` (required) | `string` |  | Set at full width at the foot, sized so it exactly fills the line, however long it is. |
| `columns` (required) | `{ title: string; links: FooterLink[] }[]` |  | Columns of links, each with a heading. |
| `details` | `ReactNode` |  | Address, hours, a contact line. |
| `legal` | `ReactNode` |  | The small print at the bottom. |
| `credit` | `ReactNode` |  | At the end of the legal line: a credit such as `&lt;PoweredByKiln />`. |
| `reveal` | `boolean` | `false` | Make it a curtain: the footer fills the screen and stays put at the bottom while the page above scrolls off it, so it is uncovered rather than scrolled to. Give the content above it a background and `position: relative; z-index: 1`. Default false. |

Source: [`src/kiln/components/marketing/Footer.tsx`](../../src/kiln/components/marketing/Footer.tsx)

## Powered by Kiln

A small credit that a site was built with Kiln, for a footer line or an about page. It takes the colour of the text around it.

**How it works.** It is one link that takes the colour of the text round it.

**Supports**

- Three sizes: sm, md and lg
- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Light and dark, and every colorway

### `PoweredByKiln`

A small credit that says a site was built with Kiln, for a footer or an about page. It takes the colour of the text around it, so it sits on any background; the mark tips up on hover.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `href` | `string` | `"https://usekiln.pages.dev"` | Where it links. Default the Kiln gallery. |
| `version` | `string` |  | Shown after the name, e.g. "0.4.0". Leave out for none. |
| `size` | `"sm" \| "md"` | `"sm"` | "sm" for a footer line, "md" to stand on its own. Default "sm". |
| `mark` | `ReactNode` |  | Replace the Kiln mark. |

Source: [`src/kiln/components/marketing/PoweredByKiln.tsx`](../../src/kiln/components/marketing/PoweredByKiln.tsx)
