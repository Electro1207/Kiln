# Menus & bars

Getting around an app: bars, sidebars, menus, mega menus and the command palette.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Navbar

Wordmark, links and one action; on a phone the links fold into a menu with a morphing button, while a utility slot (theme switch, search) stays in the bar at every width.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: reduced motion, calm, high contrast, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move through the links |
| Enter or Space | Open or close the menu on a phone |
| Esc | Close the phone menu |

### `MenuToggle`

Menu button whose two lines turn into a cross.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `open` (required) | `boolean` |  | Whether it is open. |
| `onClick` (required) | `() => void` |  | Called when it is pressed. |
| `controls` | `string` |  | Id of the menu it opens. |

### `Navbar`

Wordmark, a few links and one action. Below 640px of its own width the links fold into a menu.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `brand` (required) | `ReactNode` |  | Your logo or name, at the start of the bar. |
| `links` (required) | `NavLink[]` |  | The links in the bar. |
| `action` | `ReactNode` |  | The one action on the right, usually a Button. |
| `utility` | `ReactNode` |  | Small controls that stay in the bar at every width, beside the menu button on a phone (a theme switch, a search button). |
| `current` | `string` |  | Href of the current page. |
| `onNavigate` | `(href: string) => void` |  | Called with the link that was pressed, for a client-side router. |
| `contained` | `boolean` |  | Keep the phone menu inside the bar's own box (for previews) instead of covering the screen. |

Source: [`src/kiln/components/menus/Navbar.tsx`](../../src/kiln/components/menus/Navbar.tsx)

## Flyout and mega menu

Navigation with wide panels of grouped links and a featured card; hover intent, keyboard, and an accordion on phones. Marketing navigation with flyout and mega-menu panels. Panels open on hover after a short intent delay, stay open while the pointer crosses the gap, and swap contents in place when you move to a neighbour. Keyboard: Enter, Space or Down opens and enters a panel; Esc closes and returns focus. Under 768px of its own width the bar folds into a menu where each panel is an accordion.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: reduced motion, calm, high contrast, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter, Space or ↓ | Open a panel and move into it |
| ↑ ↓ | Move between links in the panel |
| Esc | Close the panel and return to its button |

### `FlyoutNav`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `brand` (required) | `ReactNode` |  | Your logo or name, at the start of the bar. |
| `items` (required) | `FlyoutItem[]` |  | What to show, in order. |
| `action` | `ReactNode` |  | The one action on the right. |
| `onNavigate` | `(href: string) => void` |  | Called with the link that was pressed, for a client-side router. |

Source: [`src/kiln/components/menus/FlyoutNav.tsx`](../../src/kiln/components/menus/FlyoutNav.tsx)

## Sidebar

Side navigation with nested groups that folds into an icon rail. A side navigation. Each row owns its fill, which fades in when active; the whole bar folds into an icon rail. Controlled with `value` + `onChange`, or uncontrolled with `defaultValue`.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, calm, high contrast, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move through the items |
| Enter or Space | Choose an item, or open or close a group |

### `SidebarNav`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `sections` (required) | `SidebarSection[]` |  | Groups of links, each with its own heading. |
| `value` | `string` |  | Active item id; leave out to let the nav keep it. |
| `defaultValue` | `string` |  | Starting item when uncontrolled. Defaults to the first item. |
| `onChange` | `(id: string) => void` |  | Called with the new value. |
| `header` | `(collapsed: boolean) => ReactNode` |  | Shown at the top; receives whether the rail is collapsed. |
| `collapsible` | `boolean` | `true` | Lets people fold it to a rail of icons. |
| `defaultCollapsed` | `boolean` | `false` | Whether it starts folded. |

Source: [`src/kiln/components/menus/SidebarNav.tsx`](../../src/kiln/components/menus/SidebarNav.tsx)

## Docs navigation

The sidebar this gallery uses: labelled sections of collapsible groups, a filter field (with an optional shortcut key), counts, and an active row whose fill fades in place.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, calm, high contrast, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| / (or your key) | Jump to the filter field |
| ↓ | From the filter into the list |
| Enter | Open the first match |
| Esc | Clear or leave the filter |
| Tab | Move through the rows |

### `DocsNav`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `sections` (required) | `DocsNavSection[]` |  | Groups of links, each with its own heading. |
| `value` | `string` |  | The active item or group id. Its group opens, and its row is kept in view. Leave out to let the nav track the last row picked. |
| `defaultValue` | `string` |  | Where the uncontrolled active id starts. Default none. |
| `onSelect` | `(id: string, groupId: string) => void` |  | Called on a plain click. Modified clicks (new tab) follow the href as usual. |
| `searchable` | `boolean` | `true` | Shows a filter field. The shortcut key focuses it from anywhere on the page. |
| `shortcut` | `string` | `"/"` | Key that jumps to the filter field. |
| `placeholder` | `string` |  | Shown while it is empty. |
| `emptyText` | `ReactNode` |  | Shown when nothing matches. |
| `header` | `ReactNode` |  | Shown above the links. |
| `footer` | `ReactNode` |  | Pinned under the list: a theme switch, settings, the account. |
| `rowHeight` | `number` | `32` | Row height in px. 32 by default; 36 or 40 for touch-first layouts. |
| `groupClick` | `"link" \| "toggle"` | `"link"` | What a click on a group header with items does. "link" (default) follows the group's href and the chevron toggles; "toggle" makes the whole header a button that only opens or closes the group, never navigates. Either way groups never close on their own. |
| `storageKey` | `string` |  | Remembers the open groups in localStorage under this key. |
| `aria-label` | `string` |  | Its name for screen readers. |

Source: [`src/kiln/components/menus/DocsNav.tsx`](../../src/kiln/components/menus/DocsNav.tsx)

## Dropdown menu

Actions with icons, shortcuts, ticks and a submenu. Arrow keys, type to jump, Esc to close.

**How it works.** Its panel is drawn at the end of the page, so nothing clips it. It sits by its trigger, flips to stay on screen, and closes on Escape or a press outside. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, high contrast, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Enter, Space or ↓ | Open the menu from its button |
| ↑ ↓ | Move between items |
| Home or End | First or last item |
| Type a letter | Jump to an item that starts with it |
| → or ← | Open or leave a submenu |
| Esc | Close and return to the button |

### `MenuContent`

The panel of a menu. Shared by DropdownMenu and ContextMenu; submenus are nested MenuContents.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `open` (required) | `boolean` |  | Whether it is open. |
| `onClose` (required) | `(reason: "select" \| "dismiss") => void` |  | Called when it closes. |
| `anchor` (required) | `RefObject<HTMLElement \| null> \| (() => DOMRect)` |  | What the menu opens beside. |
| `items` (required) | `MenuEntry[]` |  | What to show, in order. |
| `placement` | `Placement` | `"bottom-start"` | Which side it opens on; it flips when there is no room. |
| `group` | `string` |  | Menus that share a name hand over without closing first. |
| `restoreFocus` | `boolean` | `true` | Gives focus back to the trigger on close. |
| `onBack` | `() => void` |  | For submenus: Left arrow returns to the parent. |
| `label` | `string` |  | Visible label, and its name for screen readers. |
| `minWidth` | `number` | `208` | Narrowest it may be, in pixels. |
| `initialFocus` | `"first" \| "last" \| "none"` | `"none"` | Which row is highlighted when the menu opens: the first, the last, or none (the default; the first arrow key picks). |

### `DropdownMenu`

A menu that opens from a trigger. Items can be actions, checkboxes, labels, separators or submenus.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `MenuEntry[]` |  | What to show, in order. |
| `trigger` (required) | `(props: DropdownTriggerProps & { open: boolean }) => ReactNode` |  | Render the button that opens the menu, spreading the props onto it. |
| `placement` | `Placement` | `"bottom-start"` | Which side it opens on; it flips when there is no room. |
| `label` | `string` |  | Visible label, and its name for screen readers. |

Source: [`src/kiln/components/menus/DropdownMenu.tsx`](../../src/kiln/components/menus/DropdownMenu.tsx)

## Context menu

The same menu, opened at the pointer with a right-click. Right-click (or Shift+F10 / the Menu key) anywhere inside opens a menu at the pointer.

**How it works.** A right-click opens the dropdown menu at the pointer.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, high contrast, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Shift F10 or the Menu key | Open the menu from the keyboard |
| ↑ ↓ | Move between items |
| Esc | Close and return to the area |

### `ContextMenu`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `MenuEntry[]` |  | What to show, in order. |
| `children` (required) | `ReactNode` |  | What goes inside. |
| `label` | `string` | `"Actions"` | Visible label, and its name for screen readers. |

Source: [`src/kiln/components/menus/ContextMenu.tsx`](../../src/kiln/components/menus/ContextMenu.tsx)

## Command palette

A keyboard-first launcher with grouped results; the highlight fades between rows. A searchable command menu in a dialog. Always controlled: you decide when it is `open`; set `shortcut` to open it from the keyboard.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, high contrast
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Ctrl or ⌘ K | Open or close it, when a shortcut is set |
| ↑ ↓ | Move between results |
| Enter | Run the chosen command |
| Esc | Close |

### `CommandPalette`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `open` (required) | `boolean` |  | Whether it is open. |
| `onOpenChange` (required) | `(open: boolean) => void` |  | Called when it opens or closes. |
| `items` (required) | `CommandItem[]` |  | What to show, in order. |
| `placeholder` | `string` |  | Shown while it is empty. |
| `emptyText` | `string` |  | Shown when nothing matches. |
| `shortcut` | `string` |  | A key that opens and closes the palette with ⌘ (Mac) or Ctrl held, anywhere on the page, e.g. "k". Off when left out. |

Source: [`src/kiln/components/menus/CommandPalette.tsx`](../../src/kiln/components/menus/CommandPalette.tsx)

## Spotlight search

A search window with categories, recent searches and a live preview of the highlighted result. A search window with categories, recent searches and a preview of the highlighted result on the right. Up and Down move, Tab cycles categories, Enter opens, Esc closes. The preview hides on narrow screens.

**How it works.** It is a real overlay: focus is kept inside and given back on close, the page behind stops scrolling, and Escape closes the top layer only. Movement runs on Kiln's soft spring, using transform and opacity. Scrolling is the browser's own, and it stretches and springs back at the edge. Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, high contrast
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ↑ ↓ | Move between results |
| Tab or Shift Tab | Change category |
| Enter | Open the chosen result |
| Esc | Close |

### `SpotlightSearch`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `open` (required) | `boolean` |  | Whether it is open. |
| `onOpenChange` (required) | `(open: boolean) => void` |  | Called when it opens or closes. |
| `items` (required) | `SpotlightItem[]` |  | What to show, in order. |
| `categories` (required) | `string[]` |  | The categories to filter by. |
| `onPick` (required) | `(item: SpotlightItem) => void` |  | Called with what was picked. |
| `placeholder` | `string` |  | Shown while it is empty. |

Source: [`src/kiln/components/menus/SpotlightSearch.tsx`](../../src/kiln/components/menus/SpotlightSearch.tsx)

## Menubar

File, Edit, View: a menu bar where arrows move between menus, and a menu opens with the down key. An application menu bar (File, Edit, View). One Tab stop; Left and Right move between the menus, Down or Enter opens one, and while one is open Left and Right switch to the next.

**How it works.** Each menu is Kiln's dropdown; the bar is one Tab stop and the arrow keys move along it.

**Supports**

- Three sizes: sm, md and lg
- Your own icons with `icons`
- Every native attribute of its element
- Text and icons that follow its height (`scale`)
- Accessibility: reduced motion, high contrast, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | One stop for the whole bar |
| ← → | Move between menus; while one is open, switch to the next |
| Home or End | First or last menu |
| Enter, Space or ↓ | Open the menu on its first item |
| ↑ ↓ | Move within a menu |
| → in a submenu row | Open the submenu |
| Esc | Close and return focus to the bar |

### `Menubar`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `menus` (required) | `MenubarMenu[]` |  | The menus, from left to right. |
| `size` | `Size` | `"md"` | How big it is. |
| `label` | `string` | `"Application"` | Accessible name of the menu bar. Default "Application". |

Source: [`src/kiln/components/menus/Menubar.tsx`](../../src/kiln/components/menus/Menubar.tsx)

## Toolbar

A row of tools that is one Tab stop; arrows move between buttons and toggles. A row (or column) of tool buttons that is one stop in the Tab order: arrow keys move between the tools, Home and End jump to the ends. Items are buttons or toggles; groups are separated.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it.

**Supports**

- Three sizes: sm, md and lg
- Controlled and uncontrolled use
- Every native attribute of its element
- Text and icons that follow its height (`scale`)
- Accessibility: high contrast, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | One stop for the whole toolbar; Tab again leaves it |
| ← → | Next or previous tool (↑ ↓ when vertical) |
| Home or End | First or last tool |
| Space or Enter | Press, or toggle |

### `Toolbar`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `ToolbarEntry[]` |  | What to show, in order. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Which way it runs. |
| `size` | `Size` | `"md"` | How big it is. |
| `label` (required) | `string` |  | Accessible name of the toolbar. Required: there can be several on a page. |

Source: [`src/kiln/components/menus/Toolbar.tsx`](../../src/kiln/components/menus/Toolbar.tsx)

## Bottom tab bar

Phone navigation along the bottom edge: three to five tabs, badges, 48px targets. The navigation along the bottom of a phone app. Targets are at least 48px, and it keeps clear of the home indicator.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Every native attribute of its element
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: large targets, high contrast, colour-safe
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move between the tabs |
| Enter or Space | Open the tab |

### `BottomTabBar`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `BottomTab[]` |  | Three to five tabs. |
| `value` | `string` |  | Controlled id of the current tab. Leave out and use `defaultValue` to let it keep its own. |
| `defaultValue` | `string` |  | Where it starts when it keeps its own value. |
| `onChange` | `(id: string) => void` |  | Called with the new value. |
| `position` | `"fixed" \| "sticky" \| "inline"` | `"fixed"` | `fixed` pins it to the bottom of the window (default), `sticky` to the bottom of its scroller, `inline` leaves it where it is. |
| `showLabels` | `boolean` | `true` | Show the names under the icons. Default true. |

Source: [`src/kiln/components/menus/BottomTabBar.tsx`](../../src/kiln/components/menus/BottomTabBar.tsx)
