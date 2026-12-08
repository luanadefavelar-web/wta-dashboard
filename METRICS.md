# Decision questions and semantic definitions

All forecast metrics evaluate the same selected 2019 matches with recorded minutes > 0. The training period is frozen at 2016–2018. Missing, zero and negative durations are excluded. There is no additional completed-match filter. Empty denominators return null, not 0.

| Decision question | Malloy measure | Exact calculation |
|---|---|---|
| How much test evidence supports this comparison? | `test_n` | Count of valid held-out 2019 matches after surface and tournament-level filters. |
| How long did the selected test matches actually last? | `actual_minutes` | Sum of observed test minutes / `test_n`. |
| Which model has lower typical prediction error? | `mae_a`, `mae_b` | Sum of abs(frozen prediction − actual minutes) / `test_n`, separately for A and B. |
| Which model better avoids larger mistakes? | `rmse_a`, `rmse_b` | Square root of [sum of (frozen prediction − actual minutes)² / `test_n`]. |
| How often is each prediction within a useful planning tolerance? | `within_30_a`, `within_30_b` | Number with absolute prediction error ≤ 30 minutes / `test_n`. Exactly 30 counts as a hit. |
| How often do matches exceed their predictions? | `longer_than_pred_a`, `longer_than_pred_b` | Count(actual minutes > frozen prediction) / `test_n`, separately for A and B. Exactly equal durations do not count; empty selections return null. This does not measure tournament lateness. |
| How much does B change average error versus the baseline? | `mae_delta` | `mae_b − mae_a`; negative favors B. |
| How does B change within-tolerance performance? | `within_30_delta` | `within_30_b − within_30_a`; a fraction, multiplied by 100 for percentage points. |
| Historically, how often do matches run over two hours? | `pct_long_matches` | Count(minutes > 120) / count(minutes > 0), within the historical selection. |
| Is historical duration coverage sufficient? | `duration_coverage` | Count(minutes > 0) / all recorded matches. |

MAE is primary because minutes of error are easy to interpret. RMSE highlights large misses; tolerance capture expresses a practical planning threshold. The 30-minute tolerance is illustrative, not an organizer-validated service level. Raw classification accuracy would be misleading for a continuous outcome. We do not use MAPE because short durations magnify percentage errors.
