# WTA Duration Planning — Malloy Assignment 6

This dashboard helps tournament organizers decide whether surface-specific average match durations offer enough improvement over an overall average to support scheduling.

- **Model A:** mean positive match duration in 2016–2018 (96.6098 minutes).
- **Model B:** mean positive duration in 2016–2018 by surface: Hard 95.9875, Clay 99.0000, Grass 94.5971 minutes. An unseen or missing surface falls back to A.
- **Evaluation:** 2,589 positive-duration matches in 2019. No 2019 outcomes enter training. Filters change the evaluation slice, never the fitted averages.
- **Finding:** overall MAE is 25.6417 minutes for A and 25.6410 for B. The difference is practically negligible; B has slightly worse RMSE. These are descriptive comparisons, not significance tests.

## Files

- `model_before.malloy`: unchanged recovered model from the previous published dashboard; SHA-256 stored separately.
- `wta_model.malloy`: improved semantic model; `index.malloy` exports only `matches` and `forecasts`.
- `dashboards/evaluation.*`: main evaluation dashboard with React KPIs and chart.
- `dashboards/eval_vega.*`, `eval_react.*`, `eval_plotly.*`: identical evaluation queries and two controls, rendered through three chart layers. Toggle mouse-over detail to compare difference-only versus contextual tooltips.
- `docs/`: bundled site and self-contained Parquet data.
- `scripts/prepare_predictions.py`: reproducible training and frozen predictions (requires Python and DuckDB).
- `METRICS.md`: six decision questions and exact definitions.
- `AI_TEST_NOTES.md`, `verification.json`: documented checks, queries and outputs.
- `FEEDBACK.md`: participant-reported feedback, design changes, and test limitations.
- `REFLECTION.md`: decision brief and technical reflection including the two returned feedback forms.

## Run

Use Node 22+ and Python 3 with `duckdb` (`pip install duckdb`).

```sh
npm ci --ignore-scripts
npm run lint
npm run dev
```

Rebuild the static site:

```sh
npm run build
```

To reproduce predictions, obtain the original Parquet file from the source below and save it at the repository root as `wta_matches_2015_2019.parquet`, then run:

```sh
python scripts/prepare_predictions.py
npm run lint
npm run build
```

Source data: https://huggingface.co/datasets/luavelarr5/wta-matches-2015-2019/resolve/main/wta_matches_2015_2019.parquet
Original match records: Jeff Sackmann / Tennis Abstract, https://github.com/JeffSackmann/tennis_wta (see upstream for the source data license and retain attribution).

2015 has only one usable duration and is excluded from fitting and evaluation. Nonpositive/missing durations are excluded. Positive-duration retirements can remain: this is a forecast of recorded duration, not a completed-match-only forecast. Years reflect tournament start. This historical evaluation does not establish performance for current tennis or the operational cost of schedule overruns.

## Publishing and submission status

The existing repository is https://github.com/luanadefavelar-web/wta-dashboard . The new build is in `docs/`. The existing GitHub Pages site serves from the repository root, so the main dashboard is at `https://luanadefavelar-web.github.io/wta-dashboard/docs/evaluation.html`; the root landing page links to it. This retains the existing hosting configuration. Publication and browser verification are tracked separately; participant feedback has been incorporated, and the user confirmed the live dashboard works in a private window. Publishing uses the connected GitHub API because GitHub CLI authentication is separate from the connected account.

Canvas needs the repository URL, verified live dashboard URL, `model_before.malloy`, `wta_model.malloy`, and the completed 650–1,000-word Decision Brief & Reflection.
