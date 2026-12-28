# Tables & lists

Rows of data, from a plain table to a grid you can sort and a list of ten thousand.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Table

Sortable, selectable rows that glide to their new order; the header stays put while the body scrolls.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Icons that change share one cell and cross-fade through a small blur. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, reduced motion, high contrast, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move through the scroll area, sort buttons and checkboxes |
| Enter or Space | Sort a column (up, down, original order) or tick a row |

### `Table`

A data table with sortable columns, optional row selection and a sticky header.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `rows` (required) | `T[]` |  | The rows, in the order to show them. |
| `columns` (required) | `Column<T>[]` |  | The columns: heading, how to draw a cell, and whether it sorts. |
| `rowKey` (required) | `(row: T) => string` |  | A stable, unique key for a row. |
| `selectable` | `boolean` |  | Adds a tick box to each row. |
| `selected` | `Set<string>` |  | Controlled selected row ids. Leave out to let the table keep its own. |
| `defaultSelected` | `Set<string>` |  | Where uncontrolled selection starts. Default none. |
| `onSelectedChange` | `(next: Set<string>) => void` |  | Called with the new selection, controlled or not. |
| `sort` | `TableSort` |  | Controlled sort, or `null` for the original order. Leave out to let the table keep its own. |
| `defaultSort` | `TableSort` | `null` | Where uncontrolled sorting starts. Default `null`. |
| `onSortChange` | `(next: TableSort) => void` |  | Called with the new sort, controlled or not. |
| `caption` | `string` |  | Name of the table for screen readers. |
| `maxHeight` | `number` | `420` | Max height before the body scrolls under a sticky header. |

### `TickBox`

Fill changes colour; the tick and the dash share one cell and cross-fade.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `checked` (required) | `boolean` |  | Whether it is on. |
| `mixed` | `boolean` |  | Shows a dash: some are on, not all. |
| `onChange` (required) | `() => void` |  | Called with the new value. |
| `label` (required) | `string` |  | Visible label, and its name for screen readers. |

Source: [`src/kiln/components/tables/Table.tsx`](../../src/kiln/components/tables/Table.tsx)

## Data grid

Filter, sort, choose columns, change density, page through and act on a selection. The first column stays put. A working table: filter, sort, choose columns, page through, change density and act on a selection. The first column stays put while the rest scrolls.

**How it works.** It keeps its own state when you leave the value out, and follows yours when you pass it. Movement runs on Kiln's soft spring, using transform and opacity. Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Controlled and uncontrolled use
- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- A layout that follows its own box, not the window
- Accessibility: calm, reduced motion, high contrast, large targets
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move through the filter, density, columns menu, table and pager |
| Enter or Space | Sort a column, tick a row, or run a bulk action |

### `DataGrid`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `rows` (required) | `T[]` |  | The rows, in the order to show them. |
| `columns` (required) | `GridColumn<T>[]` |  | The columns: heading, how to draw a cell, and whether it sorts or filters. |
| `rowKey` (required) | `(row: T) => string` |  | A stable, unique key for a row. |
| `noun` (required) | `[string, string]` |  | What one row is, for counts and empty states: "ship", "ships". |
| `caption` (required) | `string` |  | Name of the table for screen readers. |
| `pageSize` | `number` | `8` | Rows on one page. |
| `query` | `string` |  | Controlled filter text. Leave out to let the grid keep its own. |
| `defaultQuery` | `string` | `""` | Where the uncontrolled filter starts. Default empty. |
| `onQueryChange` | `(query: string) => void` |  | Called with the new filter text, controlled or not. |
| `sort` | `TableSort` |  | Controlled sort, or `null` for the original order. Leave out to let the grid keep its own. |
| `defaultSort` | `TableSort` | `null` | Where uncontrolled sorting starts. Default `null`. |
| `onSortChange` | `(sort: TableSort) => void` |  | Called with the new sort, controlled or not. |
| `page` | `number` |  | Controlled page, from 1. Leave out to let the grid keep its own. |
| `defaultPage` | `number` | `1` | Where the uncontrolled page starts. Default 1. |
| `onPageChange` | `(page: number) => void` |  | Called with the new page, controlled or not. |
| `selected` | `Set<string>` |  | Controlled selected row ids. Leave out to let the grid keep its own. |
| `defaultSelected` | `Set<string>` |  | Where uncontrolled selection starts. Default none. |
| `onSelectedChange` | `(selected: Set<string>) => void` |  | Called with the new selection, controlled or not. |
| `bulkActions` | `BulkAction[]` | `[]` | What can be done with the selected rows. |

Source: [`src/kiln/components/tables/DataGrid.tsx`](../../src/kiln/components/tables/DataGrid.tsx)

## Comparison table

Plans across, features down, with the plan names held at the top as you scroll. Plans across, features down. The header with the plan names stays at the top of the scroll area and the feature column stays at the left on phones.

**How it works.** Scrolling is the browser's own, and it stretches and springs back at the edge.

**Supports**

- Every word can be changed or translated with `labels`
- Your own icons with `icons`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: colour-safe, high contrast
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Focus the scroll area, then arrow keys scroll it |

### `ComparisonTable`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `plans` (required) | `ComparisonPlan[]` |  | The plans, from left to right. |
| `groups` (required) | `ComparisonGroup[]` |  | The groups, in order, each with its own items. |
| `caption` (required) | `string` |  | Name of the table for screen readers. |
| `maxHeight` | `number` | `520` | Height in pixels before the table scrolls under its header. |

Source: [`src/kiln/components/tables/ComparisonTable.tsx`](../../src/kiln/components/tables/ComparisonTable.tsx)

## Virtual list

10,000 rows of mixed heights with sticky group headers; only what is near the viewport is drawn. Thousands of rows in a fixed-height box. Only what is near the viewport is in the DOM; rows are placed with transforms; the current group's header sticks to the top and is pushed up by the next one. Arrow keys, Page Up/Down, Home and End move the active row and keep it in view.

**How it works.** Scrolling is the browser's own, and it stretches and springs back at the edge. Only the rows near the viewport are drawn.

**Supports**

- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| ↑ ↓ | Move the active row |
| Page Up or Page Down | Move by a page |
| Home or End | First or last row |
| Enter | Choose the active row |

### `VirtualList`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `groups` (required) | `VirtualGroup<T>[]` |  | The groups, in order, each with its own items. |
| `rowHeight` (required) | `(item: T) => number` |  | Height of a row in px. Variable heights are fine; they must be known up front, so nothing jumps. |
| `renderRow` (required) | `(item: T, state: { active: boolean }) => ReactNode` |  | Draws one row; `active` is true for the one the keyboard is on. |
| `getKey` (required) | `(item: T) => string` |  | A stable, unique key for an item. |
| `getLabel` (required) | `(item: T) => string` |  | Name of a row for screen readers. |
| `onSelect` | `(item: T) => void` |  | Called with what was picked. |
| `headerHeight` | `number` | `32` | Height of a group heading, in pixels. |
| `height` (required) | `number` |  | Visible height of the list in px. |
| `label` (required) | `string` |  | Visible label, and its name for screen readers. |

Source: [`src/kiln/components/tables/VirtualList.tsx`](../../src/kiln/components/tables/VirtualList.tsx)

## Infinite feed

Loads the next page as you near the end, with skeleton rows and no jump in scroll position. A list that fetches its next page as you near the end. New items are added below what you are reading, skeleton rows hold their place while they load, and each new page fades in, so the scroll position never jumps.

**How it works.** Scrolling is the browser's own, and it stretches and springs back at the edge. It waits until it is on screen before it starts.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: calm, screen-reader hints, extended time
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Move to the Load more button after the last item |
| Enter | Load the next page without scrolling |

### `InfiniteFeed`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `load` (required) | `(cursor: string \| null) => Promise<{ items: T[]; next: string \| null }>` |  | Return the next page after `cursor` (null for the first). Return `next: null` at the end. |
| `getKey` (required) | `(item: T) => string` |  | A stable, unique key for an item. |
| `renderItem` (required) | `(item: T) => ReactNode` |  | Draws one item. |
| `skeleton` | `ReactNode` |  | Skeleton rows shown while a page loads. |
| `height` (required) | `number` |  | Visible height of the scrolling box in px. |
| `label` (required) | `string` |  | Visible label, and its name for screen readers. |
| `endText` | `ReactNode` | `"That’s everything."` | Shown when there is nothing more to load. |

Source: [`src/kiln/components/tables/InfiniteFeed.tsx`](../../src/kiln/components/tables/InfiniteFeed.tsx)
