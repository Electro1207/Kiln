# Charts

Bars, lines, areas, donuts, gauges, funnels, radars, treemaps, heatmaps and flows, drawn in SVG.

Generated from the source by `npm run gen:docs`; do not edit. Every component also takes the [feel props](../FEEL.md).

## Bar chart

Bars that grow from the baseline, with the current period in the accent. Bars grow from the baseline once in view. One hue: the highlighted bar. The hovered bar comes from the pointer's position over the whole plot, so moving between bars never flickers.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. It waits until it is on screen before it starts.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: colour-safe, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Enter the chart on one bar; Tab again leaves it |
| ← → ↑ ↓ | Move between bars; the tooltip shows on the focused bar |
| Home / End | Jump to the first or last bar |

### `BarChart`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `data` (required) | `BarDatum[]` |  | The numbers to draw. |
| `highlight` | `number` |  | Index of the bar to draw in the accent (the current period). Defaults to the last. |
| `height` | `number` | `200` | Height in pixels. |
| `format` | `(v: number) => string` | `String` | Turns a number into the text shown. |
| `title` (required) | `string` |  | What the chart shows, read by screen readers. |

Source: [`src/kiln/components/charts/BarChart.tsx`](../../src/kiln/components/charts/BarChart.tsx)

## Line chart

A line that wipes in, with a cursor that follows the pointer or the arrow keys. A line that draws itself in once in view, with a scrubbing readout.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Changes are spoken to screen readers through a live region. It is drawn as SVG, with no chart library. It waits until it is on screen before it starts.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: colour-safe, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | One tab stop for the whole chart |
| ← → | Move the cursor point by point; the value is announced |
| Home / End | Jump to the first or last point |

### `LineChart`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `data` (required) | `LinePoint[]` |  | The numbers to draw. |
| `compare` | `number[]` |  | A faint comparison series (last period), drawn in grey. |
| `height` | `number` | `200` | Height in pixels. |
| `format` | `(v: number) => string` | `String` | Turns a number into the text shown. |
| `title` (required) | `string` |  | Its heading. |

Source: [`src/kiln/components/charts/LineChart.tsx`](../../src/kiln/components/charts/LineChart.tsx)

## Stacked area

Layers of a total over time, with a readout of every layer under the cursor. Stacked areas, revealed by a wipe. The cursor comes from the pointer over the whole plot (or the arrow keys) and the readout lists every layer and the total.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. Changes are spoken to screen readers through a live region. It waits until it is on screen before it starts.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: colour-safe, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | One tab stop for the whole chart |
| ← → | Move along the weeks; every layer and the total are announced |
| Home / End | Jump to the first or last week |

### `AreaChart`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `series` (required) | `AreaSeries[]` |  | Bottom series first. The first series is the one the chart is about and gets full strength. |
| `title` (required) | `string` |  | Its heading. |
| `height` | `number` | `220` | Height in pixels. |
| `format` | `(v: number) => string` | `String` | Turns a number into the text shown. |
| `a11yLabels` | `Partial<ChartA11yLabels>` |  | Override the accessibility text (table button, summary). Merged over `chartA11yLabels`. |

Source: [`src/kiln/components/charts/AreaChart.tsx`](../../src/kiln/components/charts/AreaChart.tsx)

## Donut

Parts of a whole, drawn in one after another; hover a segment or its legend row. A ring of parts of a whole. Segments draw in one after another. The hovered segment comes from the pointer's angle around the centre, so the gaps between segments belong to a segment too and nothing flickers.

**How it works.** Its panel is drawn at the end of the page, so nothing clips it. It sits by its trigger, flips to stay on screen, and closes on Escape or a press outside. It is drawn as SVG, with no chart library. It waits until it is on screen before it starts.

**Supports**

- Any size in pixels
- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: colour-safe, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Enter the legend on one row |
| ← → ↑ ↓ | Move between segments; the centre reads the focused one and a ring marks it |
| Home / End | Jump to the first or last segment |

### `DonutChart`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `data` (required) | `DonutSegment[]` |  | The numbers to draw. |
| `title` (required) | `string` |  | Its heading. |
| `centreLabel` | `ReactNode` |  | Centre text when nothing is hovered. Defaults to the total. |
| `format` | `(v: number) => string` | `String` | Turns a number into the text shown. |
| `size` | `number` | `200` | How big it is. |
| `thickness` | `number` | `22` | Width of the ring, in pixels. |

Source: [`src/kiln/components/charts/DonutChart.tsx`](../../src/kiln/components/charts/DonutChart.tsx)

## Sparkline

A word-sized trend for running text and table cells. A word-sized line for running text and table cells. Not for KPIs: a figure on its own reads better without one. Draws in once, left to right.

**How it works.** It is drawn as SVG, with no chart library. It waits until it is on screen before it starts.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: colour-safe, screen-reader hints
- Light and dark, and every colorway

### `Sparkline`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `values` (required) | `number[]` |  | The numbers to draw, oldest first. |
| `label` (required) | `string` |  | Read by screen readers, e.g. "Share price, last 30 days, up 12%". |
| `width` | `number` | `72` | Width in pixels. |
| `height` | `number` | `20` | Height in pixels. |
| `trend` | `boolean` | `false` | Colour the line by its direction instead of the accent. |

Source: [`src/kiln/components/charts/Sparkline.tsx`](../../src/kiln/components/charts/Sparkline.tsx)

## Gauge

A half-ring meter with an optional target mark; the fill stops dead on its value. A half-ring meter. The fill and the figure move together and stop dead on the value.

**How it works.** Parts that stop against an edge move on a spring with no overshoot. It is drawn as SVG, with no chart library.

**Supports**

- Any size in pixels
- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: colour-safe, screen-reader hints
- Light and dark, and every colorway

### `GaugeChart`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `value` (required) | `number` |  | The value. Pass it to control the component. |
| `min` | `number` | `0` | Lowest value. |
| `max` (required) | `number` |  | Highest value. |
| `label` (required) | `string` |  | Visible label, and its name for screen readers. |
| `unit` | `string` |  | Written after the number. |
| `target` | `number` |  | A target to mark on the arc (a limit, a goal). |
| `targetLabel` | `string` |  | Name of the target mark. |
| `dangerAt` | `number` |  | Colour the arc negative from here up. |
| `decimals` | `number` | `0` | Digits after the decimal point. |
| `size` | `number` | `240` | How big it is. |

Source: [`src/kiln/components/charts/GaugeChart.tsx`](../../src/kiln/components/charts/GaugeChart.tsx)

## Funnel

Stages that narrow, with how many went on at each step. Stages that narrow, each bar centred and as wide as its share of the first, with the step-to-step conversion between them. Bars open from the centre once in view.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Dates and numbers are formatted by the browser's `Intl`. It waits until it is on screen before it starts.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: colour-safe, screen-reader hints
- Light and dark, and every colorway

### `FunnelChart`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `stages` (required) | `FunnelStage[]` |  | The stages from first to last, with their counts. |
| `title` (required) | `string` |  | Its heading. |
| `format` | `(v: number) => string` | `(v: number) => v.toLocaleString("en-US")` | Turns a number into the text shown. |

Source: [`src/kiln/components/charts/FunnelChart.tsx`](../../src/kiln/components/charts/FunnelChart.tsx)

## Radar

Scores on spokes for one or two series; the spoke nearest the pointer is read out. Several scores on spokes, one polygon per series (two at most: the first in the accent, the second in grey). Polygons open from the centre. The spoke nearest the pointer is read out, worked out from the pointer's angle.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Changes are spoken to screen readers through a live region. It is drawn as SVG, with no chart library. It waits until it is on screen before it starts.

**Supports**

- Any size in pixels
- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: colour-safe, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | One tab stop for the chart |
| ← → ↑ ↓ | Move between spokes; the scores are announced |
| Home / End | Jump to the first or last spoke |

### `RadarChart`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `axes` (required) | `string[]` |  | Name of each spoke, going round clockwise. |
| `series` (required) | `RadarSeries[]` |  | One or two sets of scores, one number per spoke. |
| `max` | `number` | `10` | Highest value. |
| `title` (required) | `string` |  | Its heading. |
| `size` | `number` | `280` | How big it is. |

Source: [`src/kiln/components/charts/RadarChart.tsx`](../../src/kiln/components/charts/RadarChart.tsx)

## Treemap

Parts of a whole as tiles sized by value; hover reads out a tile without flicker across the gaps. Parts of a whole as tiles sized by value, biggest in the strongest accent. The hovered tile comes from the pointer over the whole map, so the 2px gaps between tiles never flip it back and forth.

**How it works.** Movement runs on Kiln's soft spring, using transform and opacity. Changes are spoken to screen readers through a live region. Dates and numbers are formatted by the browser's `Intl`. It waits until it is on screen before it starts.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: colour-safe, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Enter the map on its largest tile |
| ← → ↑ ↓ | Move to the next or previous tile, biggest first |
| Home / End | Jump to the biggest or smallest tile |

### `TreemapChart`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `items` (required) | `TreemapItem[]` |  | What to show, in order. |
| `title` (required) | `string` |  | Its heading. |
| `height` | `number` | `320` | Height in pixels. |
| `format` | `(v: number) => string` | `(v: number) => v.toLocaleString("en-US")` | Turns a number into the text shown. |

Source: [`src/kiln/components/charts/TreemapChart.tsx`](../../src/kiln/components/charts/TreemapChart.tsx)

## Year calendar heatmap

A whole year of daily counts with weekday and month labels. A year of daily counts as a calendar: weeks across, Monday to Sunday down, months labelled along the top. The day under the pointer is read out; it is found from the pointer's position over the grid, so gaps never flicker. The cells render once; only the ring and the readout change on hover.

**How it works.** Pointer and scroll movement goes through motion values, so following it causes no React render. Scrolling is the browser's own, and it stretches and springs back at the edge. Changes are spoken to screen readers through a live region. Dates and numbers are formatted by the browser's `Intl`. It waits until it is on screen before it starts.

**Supports**

- Every word can be changed or translated with `labels`
- Any `locale` for dates and numbers
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: colour-safe, screen-reader hints
- Light and dark, and every colorway

| Key | Does |
| --- | --- |
| Tab | Enter the grid on the last day |
| ← → | Previous or next week |
| ↑ ↓ | Previous or next day |

### `YearHeatmap`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `days` (required) | `YearDay[]` |  | One entry per day, with its date and count. |
| `unit` (required) | `string` |  | Written after the number. |
| `locale` | `string` | `"en-GB"` | Locale for dates and numbers. Defaults to "en-GB". |

Source: [`src/kiln/components/charts/YearHeatmap.tsx`](../../src/kiln/components/charts/YearHeatmap.tsx)

## Sankey

Amounts flowing between columns; hover a node or band to bring its connections forward. A light Sankey: nodes in columns, bands between them as wide as the amount that flows. Hover a node or a band and everything not connected to it steps back; the last thing hovered stays lit until the pointer leaves the chart.

**How it works.** Dates and numbers are formatted by the browser's `Intl`. It is drawn as SVG, with no chart library. It waits until it is on screen before it starts.

**Supports**

- Every word can be changed or translated with `labels`
- Any size you set with a number, such as `scale={1.25}`, up to what fits its box
- Accessibility: colour-safe, screen-reader hints
- Light and dark, and every colorway

### `SankeyChart`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `nodes` (required) | `SankeyNode[]` |  | The nodes to draw. |
| `links` (required) | `SankeyLink[]` |  | The flows: where from, where to and how much. |
| `title` (required) | `string` |  | Its heading. |
| `height` | `number` | `320` | Height in pixels. |
| `format` | `(v: number) => string` | `(v: number) => v.toLocaleString("en-US")` | Turns a number into the text shown. |

Source: [`src/kiln/components/charts/SankeyChart.tsx`](../../src/kiln/components/charts/SankeyChart.tsx)
