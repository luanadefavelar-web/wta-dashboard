# Decision Brief & Reflection — Draft

**Status: The analytical and implementation sections below are drafted from verified calculations. Human feedback, feedback-driven revisions, and an explicit private-window check remain pending; the live dashboard has passed browser checks. Complete those sections before submitting.**

## Part 1: Executive Decision Brief

### Business Context & Analytical Models Compared

As a tennis player, I know that match length can make tournament schedules difficult to manage. I wanted to see whether using separate averages for different court surfaces would help organizers estimate match duration. The decision is whether the extra detail from a surface-based model is useful enough to replace one overall average.

Model A predicts 96.61 minutes for every match. Model B predicts 95.99 minutes on hard courts, 99.00 on clay, and 94.60 on grass. Both use positive recorded durations from 2016–2018, totaling 8,388 training matches. I tested them on 2,589 matches from 2019, so the predictions do not use the outcomes they are being evaluated against. I excluded 2015 from training because only one of its 2,651 matches had a usable duration.

### Performance Metrics Chosen & Why

I used mean absolute error (MAE), root mean squared error (RMSE), and the percentage of predictions within 30 minutes. MAE shows the average size of a mistake in minutes. RMSE gives larger mistakes more weight, which matters when a long match affects the rest of the schedule. The within-30-minute percentage translates error into an understandable planning tolerance, although an organizer would need to confirm whether that tolerance fits their needs.

Each calculation is defined in the Malloy model, using the same valid test matches. Missing and nonpositive durations are excluded, and an empty selection returns null. I rejected classification accuracy because duration is a continuous outcome; calling a prediction “correct” would require an arbitrary rule. I also avoided percentage error because very short matches can make percentage mistakes look disproportionately large.

### Model Evaluation Results

Overall, A's MAE was 25.6417 minutes and B's was 25.6410. That difference is practically negligible. RMSE was slightly worse for B: 31.2605 versus 31.2558 minutes. B was within 30 minutes for 66.13% of matches, compared with 65.66% for A, a gain of 0.46 percentage points.

Results differed by surface. On grass, B reduced MAE from 24.83 to 24.42 minutes across 304 matches. On clay, it increased MAE from 25.24 to 25.52 minutes across 707 matches. On hard courts, the reduction was only about 0.05 minutes across 1,578 matches.

### Strategic Business Recommendation

I would keep the overall average as a simple initial estimate. Surface alone did not provide a meaningful overall improvement. Neither model is precise enough to guarantee court slots: approximately one-third of predictions missed by more than 30 minutes. I would monitor MAE and within-30-minute performance by surface during a prospective trial before changing scheduling practices. These historical records may include retirements, and the analysis does not estimate overrun costs, suitable buffers, or performance in current tournaments.

## Part 2: Technical & Design Reflection

### Before and After the Semantic Model

The original model already defined usable durations and the share of matches lasting over two hours. I preserved that file unchanged. However, it could not answer which forecasting model had lower error because it contained no predictions or performance measures. After the update, that question has a defined answer: B's MAE is slightly lower, but by less than 0.001 minute overall. This is a change from an unavailable comparison to a documented result, rather than a correction to an invented original answer.

The improved model hides raw durations and prediction columns, documents the training/test split, and includes rules telling the AI to use the named metrics. Three plain-English checks asked about average prediction error, within-half-an-hour performance, and matches lasting over two hours. The queries used the named measures. The historical long-match rate remained 23.20%, showing that its denominator was preserved. An additional empty-filter check returned zero observations and null metrics. A raw-duration query failed, as intended.

### Vega-Lite vs. React vs. Plotly

All three versions use the same query and filters. Each supports a compact tooltip and a contextual version showing both MAEs and the sample size. Contextual detail is the provisional default because it explains the comparison behind a small difference.

| Comparison | Vega-Lite | React | Plotly |
|---|---|---|---|
| Time to get right | Not separately timed | Not separately timed | Not separately timed |
| Implementation approach | Declarative chart specification | Custom SVG bars and scorecards | Chart library with built-in interactions |
| Mouse-over design | Field-based tooltip | Hover/focus explanation below chart | Formatted comparison tooltip |
| Reason to choose | Consistent standard charts | Control over layout and keyboard detail | Built-in chart interactions |

The main dashboard provisionally uses React for its KPI cards and comparison chart. Linting and bundling passed. Live browser checks verified the metrics, both filters, all three chart layers, and both tooltip settings. A separate private-window check remains pending.

### Dashboard Design & A/B Feedback

I organized the dashboard around a scheduling decision, put the model comparison first, and included the baseline difference and sample size with each KPI. I kept two relevant filters, used one blue accent, and placed segment evidence below the summary. An improvement made independently was to show the direction of the error difference explicitly: negative values favor B. This prevents a smaller number from being mistaken for worse performance.

**Pending real feedback:** Run the five-second test and the same scheduling task with two tennis-relevant participants. Replace this paragraph with their roles, each person's preferred version and reason, observed difficulties, and the specific changes made in response. Record the responses in `FEEDBACK.md`, update the layer comparison after visual review, then rebuild and publish the revised dashboard. No participant responses have been collected yet.
