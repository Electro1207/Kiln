# Workspace

Tools people work in all day: trees, boards, sortable lists, panels, calendars, files and filters.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Tree view

A file explorer with the full keyboard model of a tree; folders open with a smooth change of height. A file explorer tree (WAI-ARIA tree pattern). Up/Down move, Right opens or steps in, Left closes or steps out, Home/End jump, * opens siblings, Enter/Space selects, and typing jumps to a name.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Movement runs on Kiln's soft spring, using transform and opacity. Icons that change share one cell and cross-fade through a small blur.

**Supports**

- Controlled and uncontrolled use
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ↑ ↓ | Move between visible items |
| → | Open a folder, or step into it |
| ← | Close a folder, or step out |
| Home or End | First or last item |
| * | Open all siblings |
| Enter or Space | Select |
| Type a name | Jump to it |

### `TreeView`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `nodes` (required) | `TreeNode[]` |  | The nodes to draw. |
| `selected` | `string \| null` |  | Controlled selected node id, or `null` for none. Leave out to let the tree keep its own. |
| `defaultSelected` | `string \| null` | `null` | Where the uncontrolled selection starts. Default none. |
| `onSelect` | `(id: string, node: TreeNode) => void` |  | Called when a node is selected, controlled or not. |
| `expanded` | `string[]` |  | Controlled open folder ids. Leave out to let the tree keep its own. |
| `defaultExpanded` | `string[]` | `[]` | Where the uncontrolled open folders start. Default none. |
| `onExpandedChange` | `(expanded: string[]) => void` |  | Called with the open folder ids after a folder opens or closes, controlled or not. |
| `label` (required) | `string` |  | Visible label, and its name for screen readers. |

Source: [`src/kiln/components/workspace/TreeView.tsx`](../../src/kiln/components/workspace/TreeView.tsx)

## Kanban board

Drag cards within and between columns, or move them from each card’s menu. Counts follow. Columns of cards. Drag a card within or between columns (a long press starts the drag on touch), or use its menu to move it from the keyboard.

**How it works.** Its panel is drawn at the end of the page, so nothing clips it. It sits by its trigger, flips to stay on screen, and closes on Escape or a press outside. It keeps its own state when you leave the value out, and follows yours when you pass it. Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render. Scrolling is the browser's own, and it stretches and springs back at the edge. Changes are spoken to screen readers through a live region.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: screen-reader hints, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move between cards and their menu buttons |
| Space or Enter | Pick a card up, then drop it |
| ↑ ↓ | While held: move within the column |
| ← → | While held: move to the next or previous column |
| Esc | While held: put the card back |
| Enter on the ⋯ button | Open the move menu: Move to a column, to the top, up or down |

### `KanbanBoard`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `columns` | `KanbanColumn[]` |  | Controlled columns. Leave out to let the board keep its own. |
| `defaultColumns` | `KanbanColumn[]` |  | Where an uncontrolled board starts. Default empty. |
| `onChange` | `(columns: KanbanColumn[]) => void` |  | Called with the new columns after a card moves, controlled or not. |
| `renderCard` | `(card: KanbanCard) => ReactNode` |  | Replace the default card body. |

Source: [`src/kiln/components/workspace/KanbanBoard.tsx`](../../src/kiln/components/workspace/KanbanBoard.tsx)

## Sortable list

Reorder by dragging a handle, or focus the handle and use the arrow keys. A list reordered by dragging its handles. Keyboard: focus a handle and use the Up and Down arrows (Home and End jump to either end).

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Parts that stop against an edge move on a spring with no overshoot. Changes are spoken to screen readers through a live region.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: screen-reader hints, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move to a row's handle |
| ↑ ↓ | Move the row one place |
| Home or End | Move the row to the top or bottom |

### `SortableList`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` | `T[]` |  | Controlled items in order. Leave out to let the list keep its own. |
| `defaultItems` | `T[]` |  | Where an uncontrolled list starts. Default empty. |
| `onReorder` | `(items: T[]) => void` |  | Called with the new order, controlled or not. |
| `getKey` (required) | `(item: T) => string` |  | A stable, unique key for an item. |
| `getLabel` (required) | `(item: T) => string` |  | Text read out when an item moves, e.g. its title. |
| `renderItem` (required) | `(item: T, index: number) => ReactNode` |  | Draws one item. |
| `label` (required) | `string` |  | Visible label, and its name for screen readers. |

Source: [`src/kiln/components/workspace/SortableList.tsx`](../../src/kiln/components/workspace/SortableList.tsx)

## Resizable panels

Split panes with a draggable divider: arrow keys, limits, and a double-click to reset. Two panels with a draggable divider. Arrow keys move it by 2% (Shift: 10%), Home and End go to the limits, and a double-click resets it.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Pointer and scroll movement goes through motion values, so following it causes no React render. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: reduced motion, large targets, strong focus
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Focus the divider |
| ← → (↑ ↓ when stacked) | Resize by 2% |
| Shift + arrows | Resize by 10% |
| Home or End | Go to the smallest or largest first panel |
| Enter | Reset to the starting size |

### `ResizablePanels`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `first` (required) | `ReactNode` |  | What is in the first pane. |
| `second` (required) | `ReactNode` |  | What is in the second pane. |
| `direction` | `"horizontal" \| "vertical"` | `"horizontal"` | Side by side, or one above the other. |
| `defaultSize` | `number` | `50` | Share of the first panel, 0–100. |
| `minFirst` | `number` | `120` | Smallest size of each panel in px. |
| `minSecond` | `number` | `120` | Smallest the second pane may be, in pixels. |
| `label` | `string` |  | Accessible name of the divider. Wins over `labels.resize`. |
| `onResize` | `(percent: number) => void` |  | Called with the size of the first pane, in percent. |

Source: [`src/kiln/components/workspace/ResizablePanels.tsx`](../../src/kiln/components/workspace/ResizablePanels.tsx)

## Filter bar

Search, filter chips with their own editors, a sort menu and saved views. Search, filter chips with their own editors, a sort menu and saved views. Each active filter is a chip; "Clear all" appears once anything is set.

**How it works.** Its panel is drawn at the end of the page, so nothing clips it. It sits by its trigger, flips to stay on screen, and closes on Escape or a press outside. It keeps its own state when you leave the value out, and follows yours when you pass it. Parts that stop against an edge move on a spring with no overshoot. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move between search, chips and menus |
| ↑ ↓ | Move in a filter's options |
| Enter or Space | Tick an option |

### `FilterBar`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `fields` (required) | `FilterField[]` |  | What can be filtered, and how. |
| `filters` | `FilterValues` |  | Active filters by field id; leave out to let the bar keep them. |
| `defaultFilters` | `FilterValues` | `{}` | Starting filters when uncontrolled. |
| `onFiltersChange` | `(f: FilterValues) => void` |  | Called with every filter that is set. |
| `query` | `string` |  | Search text; leave out to let the bar keep it. |
| `defaultQuery` | `string` | `""` | Starting search text when uncontrolled. |
| `onQueryChange` | `(q: string) => void` |  | Called with the search text. |
| `sorts` | `SortOption[]` |  | The ways to sort. |
| `sort` | `string` |  | Chosen sort id; leave out to let the bar keep it. |
| `defaultSort` | `string` |  | Starting sort id when uncontrolled. |
| `onSortChange` | `(id: string) => void` |  | Called with the id of the sort picked. |
| `views` | `SavedView[]` |  | Saved sets of filters. |
| `summary` | `string` |  | Shown after the controls, e.g. "12 results". |
| `searchLabel` | `string` |  | Search field label and placeholder. Wins over `labels.search`. |

Source: [`src/kiln/components/workspace/FilterBar.tsx`](../../src/kiln/components/workspace/FilterBar.tsx)

## File manager

Grid or list, breadcrumbs, Shift and Ctrl/Cmd selection, drag onto folders, rename in place, a context menu. A small file manager: grid or list, breadcrumbs, click / Shift / Cmd-or-Ctrl selection, drag files onto folders (or onto a breadcrumb to move them up), rename in place (F2), a context menu, and an empty-folder state. Keyboard: arrows move, Shift+arrows extend, Space toggles, Enter opens, Backspace goes up, Delete removes, Cmd/Ctrl+A selects all.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Scrolling is the browser's own, and it stretches and springs back at the edge. Changes are spoken to screen readers through a live region.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Arrow keys | Move between files |
| Shift + Arrow keys | Extend the selection |
| Space | Toggle a file |
| Enter | Open |
| F2 | Rename |
| Backspace | Go up a folder |
| Delete | Remove |
| Ctrl or Cmd + A | Select all |

### `FileManager`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `initial` (required) | `FMNode[]` |  | The files and folders it starts with. |
| `rootName` | `string` | `"Home"` | Name of the top folder. |
| `onOpenFile` | `(node: FMNode) => void` |  | Called when a file is opened. |
| `onChange` | `(nodes: FMNode[]) => void` |  | Called with the new value. |

Source: [`src/kiln/components/workspace/FileManager.tsx`](../../src/kiln/components/workspace/FileManager.tsx)

## Calendar month

A month of events with a day agenda; months and days slide the way you move. A month of events with a day agenda. Months slide in the direction you move; so do days.

**How it works.** Its panel is drawn at the end of the page, so nothing clips it. It sits by its trigger, flips to stay on screen, and closes on Escape or a press outside. It keeps its own state when you leave the value out, and follows yours when you pass it. Parts that stop against an edge move on a spring with no overshoot. Changes are spoken to screen readers through a live region. Dates and numbers are formatted by the browser's `Intl`.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Any `locale` for dates and numbers
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ← → | Previous or next day |
| ↑ ↓ | Previous or next week |
| Enter or Space | Pick the day |
| Tab | Move to the +N more button |

### `CalendarMonth`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `events` (required) | `CalEvent[]` |  | The events to place on the calendar. |
| `value` | `Date` |  | Controlled selected day. Leave out to let the calendar keep its own. |
| `defaultValue` | `Date` |  | Where the uncontrolled calendar starts. Default today. |
| `defaultDate` | `Date` |  | Same as `defaultValue`; kept for existing code. |
| `onChange` | `(date: Date) => void` |  | Called with the day picked, controlled or not. |
| `maxPerDay` | `number` | `2` | Chips shown in a day cell before “+N more”. |
| `locale` | `string` |  | BCP 47 locale for month and day names. Weeks always start on Monday. Defaults to English. |

Source: [`src/kiln/components/workspace/CalendarMonth.tsx`](../../src/kiln/components/workspace/CalendarMonth.tsx)

## Week calendar

Events on a time grid, overlapping ones side by side, a line for now; one day at a time on phones. A week on a time grid. Events sit by their start and end; ones that overlap share the column side by side. A line marks the current time in today's column. Below 640px of its own width it becomes a one-day scheduler with a strip of days to switch between.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Scrolling is the browser's own, and it stretches and springs back at the edge. Dates and numbers are formatted by the browser's `Intl`.

**Supports**

- Every word can be changed or translated with `labels`
- Any `locale` for dates and numbers
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, high contrast, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move to an event, then press Enter to select it |
| ← → | Switch day on phones |
| Home or End | First or last day on phones |

### `WeekCalendar`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `days` (required) | `Date[]` |  | The days to show, in order (usually seven). |
| `events` (required) | `CalendarEvent[]` |  | The events to place on the calendar. |
| `startHour` | `number` | `7` | First and last hour on the grid. |
| `endHour` | `number` | `23` | Last hour shown, from 0 to 24. |
| `now` | `Date` |  | "Now", for the current-time line and today's mark. |
| `hourHeight` | `number` | `48` | Height of one hour, in px. |
| `height` | `number` | `520` | Height of the scrolling area. |
| `locale` | `string` | `"en-US"` | BCP 47 locale for day names and times. |
| `onSelect` | `(event: CalendarEvent) => void` |  | Called with what was picked. |
| `selectedId` | `string \| null` |  | Id of the event that is selected. |

Source: [`src/kiln/components/workspace/WeekCalendar.tsx`](../../src/kiln/components/workspace/WeekCalendar.tsx)

## Gantt chart

Task bars over dates with dependency arrows and a line for today; hover a task to bring its chain forward. Tasks as bars over dates, with arrows from each task to the ones waiting on it, and a line for today. Names stay pinned while the dates scroll. Hovering or focusing a task brings forward its chain of dependencies.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Scrolling is the browser's own, and it stretches and springs back at the edge. Dates and numbers are formatted by the browser's `Intl`. It waits until it is on screen before it starts.

**Supports**

- Every word can be changed or translated with `labels`
- Any `locale` for dates and numbers
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, high contrast
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Focus the timeline |
| ← → ↑ ↓ | Scroll the timeline |

### `GanttChart`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `tasks` (required) | `GanttTask[]` |  | The tasks, with their dates and what they depend on. |
| `from` (required) | `string` |  | ISO date range shown. |
| `to` (required) | `string` |  | Last date shown. |
| `today` | `string` |  | Date the "today" line is drawn at. |
| `dayWidth` | `number` | `18` | Width of one day in px. |
| `rowHeight` | `number` | `44` | Height of one row, in pixels. |
| `title` (required) | `string` |  | Its heading. |
| `locale` | `string` | `"en-GB"` | BCP 47 locale for month and date text. |

Source: [`src/kiln/components/workspace/GanttChart.tsx`](../../src/kiln/components/workspace/GanttChart.tsx)

## Notification preferences

Events against channels, with select-all for each row and column; cards on a phone. Which events reach which channels. Each row and each column has its own select-all. On a narrow screen each event becomes a card with its channels in a row.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Icons that change share one cell and cross-fade through a small blur.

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
| Tab | Move between switches |
| Space | Turn a channel on or off |

### `NotificationPreferences`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `channels` (required) | `PrefChannel[]` |  | The ways to be told, such as email and push. |
| `groups` (required) | `PrefGroup[]` |  | The groups, in order, each with its own items. |
| `value` | `PrefValue` |  | Controlled preferences. Leave out to let the grid keep its own. |
| `defaultValue` | `PrefValue` |  | Where uncontrolled preferences start. Default everything off. |
| `onChange` | `(v: PrefValue) => void` |  | Called with the new preferences, controlled or not. |

Source: [`src/kiln/components/workspace/NotificationPreferences.tsx`](../../src/kiln/components/workspace/NotificationPreferences.tsx)
