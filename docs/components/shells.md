# App shells

Whole-screen layouts: sidebars, stacked pages, headings, grid and stacked lists, a dashboard.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Sidebar layout

A tinted frame with a collapsible sidebar and a top bar around a sheet; a drawer on phones. Collapsing slides only the sheet's left edge and the page with it, so the top bar's actions and the sheet's right edge stay put. Sidebar application shell: a tinted frame holds the sidebar and the top bar, and the page sits on a sheet. Collapsing never animates a width, and the right side never moves: the top bar's actions and the sheet's right edge stay put. The layout commits at once, then the sheet's left edge (a rounded piece drawn over a static body) and the page content slide together from where they were, by transform only, so the content reflows exactly once. One motion value drives it, and a second click mid-slide reverses from where it is. Below 768px of its own width the sidebar moves into a drawer behind a menu button.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render. Icons that change share one cell and cross-fade through a small blur. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move through the menu button, sidebar and page |
| Enter or Space | Go to a section, or collapse or expand the sidebar |
| Esc | Close the phone drawer |

### `AppShell`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `brand` (required) | `(collapsed: boolean) => ReactNode` |  | Mark and name, shown at the top of the sidebar. `collapsed` is true in the icon rail. |
| `nav` (required) | `ShellNavSection[]` |  | The links in the sidebar, in sections. |
| `value` | `string` |  | Controlled active nav id. Leave out to let the shell keep its own. |
| `defaultValue` | `string` |  | Where the uncontrolled shell starts. Default the first nav item. |
| `onNavigate` | `(id: string) => void` |  | Called with the id of the nav item picked, controlled or not. |
| `topBar` | `ReactNode` |  | The top bar's contents (search, actions, account). |
| `footer` | `(collapsed: boolean) => ReactNode` |  | Pinned to the bottom of the sidebar (account, settings). |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `height` | `number \| string` | `640` | Height of the shell. Use "100dvh" for a full page; a number for a framed preview. |

Source: [`src/kiln/components/app-shells/AppShell.tsx`](../../src/kiln/components/app-shells/AppShell.tsx)

## Stacked layout

One top bar, the page heading on the ground, then the content on a sheet; the links fold into a panel on phones. Stacked application layout: one top bar, the page heading on the ground, then the content on a sheet. Below 768px of its own width the links fold into a panel under the bar.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move through links and actions |
| Enter or Space | Go to a page, or open and close the phone menu |

### `StackedLayout`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `brand` (required) | `ReactNode` |  | Your logo or name, at the start of the bar. |
| `links` (required) | `StackedLink[]` |  | The links in the top bar. |
| `value` (required) | `string` |  | The value. Pass it to control the component. |
| `onNavigate` (required) | `(id: string) => void` |  | Called with the link that was pressed, for a client-side router. |
| `actions` | `ReactNode` |  | Right side of the bar: notifications, account. |
| `header` | `ReactNode` |  | Sits under the bar on the ground colour: usually a PageHeading. |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `height` | `number \| string` | `640` | Height in pixels. |

Source: [`src/kiln/components/app-shells/StackedLayout.tsx`](../../src/kiln/components/app-shells/StackedLayout.tsx)

## Headings

Page, section and card headings; a page's secondary actions fold into a menu when it gets narrow.

**How it works.** Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Three sizes: sm, md and lg
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ← → | Move between heading tabs |
| Home or End | First or last tab |
| Tab | Move to actions or the More menu |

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

## Grid lists

People as cards with a split footer of actions, and projects as compact tiles.

**How it works.** It waits until it is on screen before it starts.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move between actions and links |
| Enter or Space | Press an action |

### `PeopleGrid`

People as cards in a responsive grid, each with a split footer of actions (email, call). Cards rise in once as the grid comes into view.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `people` (required) | `PersonCard[]` |  | The people to show. |

### `ProjectGrid`

Projects as compact tiles: a coloured initials block, the name and a line of meta.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `projects` (required) | `ProjectTile[]` |  | The projects to show. |

Source: [`src/kiln/components/app-shells/GridList.tsx`](../../src/kiln/components/app-shells/GridList.tsx)

## Stacked list

Rows with a picture, two lines each side and a chevron; switch to select mode for checkboxes. Rows with a picture, two lines on the left and two on the right, and a chevron. With `selected`, each row gets a checkbox; without it, each row is a link or button. The right column folds under the title on narrow containers.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move between rows |
| Enter | Open a row |
| Space | Tick a row in select mode |

### `StackedList`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `rows` (required) | `StackedRow[]` |  | The rows, in the order to show them. |
| `selected` | `Set<string>` |  | Selected row ids. Passing `selected`, `defaultSelected` or `onSelectedChange` turns on the checkboxes. |
| `defaultSelected` | `Set<string>` |  | Starting selection when uncontrolled. |
| `onSelectedChange` | `(next: Set<string>) => void` |  | Called with the ids that are selected. |
| `onOpen` | `(id: string) => void` |  | Called with the id of the row that was opened. |
| `label` (required) | `string` |  | Visible label, and its name for screen readers. |

Source: [`src/kiln/components/app-shells/StackedList.tsx`](../../src/kiln/components/app-shells/StackedList.tsx)

## Heading tabs

Link-style tabs under a heading; each tab owns an underline that fades in, and the row scrolls when narrow.

**How it works.** Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Three sizes: sm, md and lg
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: large targets, high contrast
- Light and dark, and every colorway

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

## Dashboard screen

An overview screen built from Stat, BarChart, Card and StackedList: colour on the data, not the chrome. A figure that counts up once when it scrolls into view.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render. Dates and numbers are formatted by the browser's `Intl`. It waits until it is on screen before it starts.

**Supports**

- Any `locale` for dates and numbers
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, no flashing, colour-safe, screen-reader hints
- Light and dark, and every colorway

### `Stat`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `label` (required) | `string` |  | Visible label, and its name for screen readers. |
| `value` (required) | `number` |  | The value. Pass it to control the component. |
| `format` | `Intl.NumberFormatOptions` |  | Turns a number into the text shown. |
| `delta` | `number` |  | Change against the previous period, as a fraction (0.12 = +12%). |
| `invert` | `boolean` |  | Set when a rise is bad news (latency, churn) so the colour reads right. |
| `note` | `string` |  | Small text beside the change, e.g. "since last week". |
| `locale` | `string` | `"en-GB"` | Locale for dates and numbers. |

Source: [`src/kiln/components/data-display/Stat.tsx`](../../src/kiln/components/data-display/Stat.tsx)
