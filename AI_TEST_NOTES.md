# Semantic model checks

These are assistant-run checks, not human usability feedback. Exact executed queries, compiled SQL, and outputs are recorded in `verification.json`.

## Three plain-English questions

1. **Which duration prediction has lower average error?** The assistant selected `mae_a` and `mae_b` from `forecasts`, not a new formula. A = 25.6416683382; B = 25.6410214027 minutes; n = 2,589.
2. **Which model predicts durations within half an hour more often?** The assistant selected `within_30_a`, `within_30_b`, and `within_30_delta`. A = 65.6624%; B = 66.1259%; delta = +0.4635 percentage points.
3. **What share of matches lasts more than two hours?** The assistant selected `pct_long_matches` from `matches`. Result = 2,547 / 10,978 = 23.2009%, not 2,547 / all 13,935 rows.

## Before/after interpretation

The preserved original model has no predictions, `forecasts` source, or performance measures. It cannot support the first two questions without adding new analytical definitions. The improved model makes them answerable with named measures. Do not claim the original model returned a different numerical accuracy or error: that would be fabricated. The long-match definition already existed and is preserved; its answer should agree before and after.

## Additional checks

- Independent Python/DuckDB calculations agree with the Malloy performance calculations to floating-point precision.
- Segment results: Grass n=304, MAE A=24.8345/B=24.4198; Hard n=1,578, A=25.9793/B=25.9315; Clay n=707, A=25.2351/B=25.5177.
- A nonexistent surface yields test_n=0 and null MAE, RMSE, and within-30 share.
- A consumer query attempting to average raw `minutes` fails; documented measures remain queryable.
- Lint and static bundling pass. Live browser checks passed for the main metrics, surface selection (Grass n=304), tournament-level selection (Grand Slam n=505), resetting filters, all three chart layers, and both tooltip settings. The user subsequently confirmed that the dashboard works in a private window. Responsive layout across device sizes remains unverified.
- Predictions remain fixed across filters; both models are compared on the same rows. The same data and measures feed all three visualization layers.

## Private-window verification

The user was asked to open the live main dashboard in a private window and check chart loading and filters, then confirmed that it works. This confirms the reported main-page check; a separate private-window test of every visualization layer was not documented.
