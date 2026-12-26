# Contribution calendars and trend charts

## activity

> Date × count → week columns, day rows + intensity legend + values on focus. Missing ≠ zero. Limit scrolling to the calendar on narrow screens.

- [G] On the [contribution calendar](https://docs.github.com/en/account-and-profile/how-tos/contribution-settings/viewing-contributions-on-your-profile), select a cell to view a day's activity. Select a start date and Shift-click the end date for a range of up to one month.
- Header ≔ reporting period + total contributions + year selector. Plot weeks horizontally and weekdays vertically. Align month names with their weeks. Use ≈10px squares with ≈3px gaps, a neutral fill for zero, four progressively darker greens for positive counts, and a distinct texture for missing data. Label the scale from “Less” to “More” below.
- Show full dates and counts on focus and hover. Tab once to enter, move left/right by week and up/down by day, and press Enter to select and update details below. On narrow screens, scroll only the calendar horizontally and bring focused cells into view. Check year boundaries, leap days, and blank placeholders for date continuity, visible focus, and agreement between daily totals and details.

## series

> Metric + unit + range → encode series by color and line style + show actual values. Break lines at gaps, show a zero baseline for bars, and offer an equivalent table.

- [G] [Primer data visualization](https://primer.style/product/ui-patterns/data-visualization/) specifies 2px lines, a solid first line, and distinct styles for the rest. It recommends at most five lines. Axis labels need ≥4.5∶1 contrast against the background and axis lines ≥3∶1.
- Show the metric name, unit, and date range in the header. Pair each series name with its line sample. Multiple series without direct labels ⇒ keep the legend visible. For dense data, reduce tick labels first, ≡ actual samples. Plot zeros on the baseline and break lines at missing values. Start bars at zero and show the zero baseline for negative values.
- On hover or keyboard movement along the time axis, show a vertical guide and all values for that date. Place readings below the chart on narrow screens. Allow switching to an equivalent data table. Check that intersecting lines remain distinct in grayscale and high contrast. Compare units, dates, table values, and tooltip readings before and after filtering.
