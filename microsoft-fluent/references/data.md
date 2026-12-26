# Data · Admin centers, industrial terminals and diagnostics

## grid · Start with what users need to compare
- Data structure ≔ scope + period + columns + rows + sort + selection + freshness. Keep current scope, time range and filters near the title. Distinguish global actions from actions on the selected set or one row.
- Prefer a semantic table for read-only display. Include a caption, row and column headers and sort state. Choose a full grid only for cell navigation and editing. Allow normal text selection and IME input while editing. Esc exits cell editing before handling outer layers.
- Keep the entity name in the first column with key status beside it. Align times, units and numbers. Sort by actual values. Distinguish 0, uncollected, unavailable, inapplicable, permission denied and stale values. Follow domain precision for decimal places and avoid implying extra precision.
- Show the filtered scope and removable conditions. For remote sorting, pagination and export, distinguish “This page”, “All matches” and “Selected”. Never invent a total for Select All when the denominator is unknown. Give trailing row commands touch and keyboard alternatives.
- When columns no longer fit, narrow nonessential ones first, then reflow into multiple lines. If comparison requires two dimensions, limit horizontal scrolling to the table and retain context through the first column and header. Check that sticky layers leave focus visible after zooming.
- When virtualizing large tables, preserve stable row keys, logical positions and focus. Bind request results to the filter version. Apply batches only to the set captured at submission and identify successful and failed subsets.

## telemetry · Actual state and control
[D] Reading ≔ value × unit × source × observedAt × quality. Omit unavailable fields according to what is known. Distinguish the last observation from the present. Use product-defined freshness thresholds. Never invent an expiry interval in seconds.
- Control ≔ intent → pending(request) → confirmed | rejected | timed-out | unknown. A button click confirms intent only. Match acknowledgments by device ID and request ID. A late acknowledgment from a previous attempt must never overwrite a newer confirmed state.
- Derive running, stopped, queued, insufficient resources, permission denied and disconnected messages from authoritative data. If only head-of-queue progress and queue length are known, show only those two values. Use indeterminate progress for unknown totals. Avoid extrapolating real values to smooth progress.
- Preserve server decision intervals, network messages, fields, saved data, permissions and start/stop acknowledgments. Update materials and motion on the render clock. Refresh readings on real events. Never manufacture placeholder readings for unavailable power, temperature or frame data.
- Megastructures and three-dimensional scenes ≔ center the model and keep status and controls clear of key structures. Describe the current part in the inspector and mark selection with both outline and text. Hover must leave the camera in place. Preserve the viewing angle across detail changes. In narrow windows, move the inspector to a subpage or dismissible overlay.
- Test normal delivery, delays, out-of-order delivery, packet loss, duplicate submissions, device switching, disconnection and reconnection. Verify that the screen never announces successful operation before authoritative acknowledgment.

## charts · Explain change
- Use bars for categories, lines for change and scatter plots or histograms for distributions. Give ratios a clear denominator. Keep a metric card only if the value directly supports the task in the window. Label units, time range, baseline and data source on the chart.
- Leave gaps in trend lines where values are missing. Preserve spikes when downsampling or state the aggregation method. Give alert thresholds a source. Reinforce color bands with labels and line styles. Avoid sharing a scale across unlike units.
- Make point values available on hover and by keyboard. Supply a data table or concise equivalent description. Let users pause a live scrolling view without stopping data collection. Verify legend and line contrast after switching themes.
