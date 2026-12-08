# Decision Brief & Reflection

## Part 1: Executive Decision Brief

### Business Context & Analytical Models Compared

As a tennis player, I know that match length can make tournament schedules difficult to manage. I wanted to see whether separate averages for different surfaces would help organizers estimate match duration. The decision is whether that extra detail improves predictions enough to replace one overall average.

Model A predicts 96.61 minutes for every match. Model B predicts 95.99 minutes on hard courts, 99.00 on clay, and 94.60 on grass. Both use 8,388 positive-duration matches from 2016–2018. I tested them on 2,589 matches from 2019, keeping test outcomes out of training. I excluded 2015 because only one of its 2,651 matches had a usable duration.

### Performance Metrics Chosen & Why

I used mean absolute error (MAE), root mean squared error (RMSE), and the percentage of predictions within 30 minutes. MAE shows the average size of a mistake in minutes. RMSE gives larger mistakes more weight, which matters when one match affects the next. The within-30-minute percentage gives an understandable planning tolerance, although an organizer would need to confirm whether it fits their needs.

Malloy defines each metric using the same selected valid test matches. Missing and nonpositive durations are excluded, and empty denominators return null. I rejected classification accuracy because duration is continuous and calling a prediction correct requires a tolerance. I avoided percentage error because very short matches can exaggerate percentage mistakes. After feedback, I also added the share of matches lasting strictly longer than each prediction.

### Model Evaluation Results

Overall, A's MAE was 25.6417 minutes and B's was 25.6410, a practically negligible difference. B had slightly worse RMSE: 31.2605 versus 31.2558 minutes. B was within 30 minutes for 66.13% of matches, compared with 65.66% for A, a gain of 0.46 percentage points.

On grass, B reduced MAE from 24.83 to 24.42 minutes across 304 matches. On clay, it increased MAE from 25.24 to 25.52 across 707 matches. On hard courts, the reduction was only about 0.05 minutes across 1,578 matches. Actual duration exceeded the prediction for 45.11% of matches under A and 45.19% under B.

### Strategic Business Recommendation

I would keep the overall average as a simple starting estimate. Surface alone added little overall accuracy. Neither model guarantees court slots: about one-third of predictions missed by more than 30 minutes. I would monitor MAE, within-30 performance and underestimation by surface in a prospective trial. Underestimation does not directly measure tournament delays or establish a safe buffer. The records may include retirements, and historical results do not establish performance for current tournaments.

## Part 2: Technical & Design Reflection

### Before and After the Semantic Model

The original model defined valid durations and the share of matches over two hours, but could not compare forecasting errors. After adding predictions and documented measures, “Which prediction has lower average error?” became answerable: B's MAE was lower by less than 0.001 minute. This changed an unavailable comparison into a defined answer; it did not correct a previously reported numerical error.

The improved model hides raw duration and prediction columns and includes agent rules about denominators and the frozen training/test split. Three plain-English checks used named measures for prediction error, within-half-an-hour performance, and matches over two hours. The historical long-match rate remained 23.20%. An empty-filter check returned null metrics, and a query attempting to average raw duration failed as intended.

### Vega-Lite vs. React vs. Plotly

All three versions use the same query and menus. I tried difference-only and contextual mouse-overs. Both participants preferred comparison plus sample size, which remained the default.

| Comparison | Vega-Lite | React | Plotly |
|---|---|---|---|
| Time to get right | Not separately timed | Not separately timed | Not separately timed |
| Appearance | Standard chart and axes | Values printed beside bars | Larger chart with grid and axes |
| Mouse-over | Field-based comparison | Hover/focus explanation | Floating comparison tooltip |
| Reason to choose | Concise chart specification | Layout and visible-value control | Built-in chart interactions |

I kept React for the main dashboard's scorecards and chart, with Plotly available as an alternative. Linting, bundling and live checks verified the original metrics, both filters, three layers and tooltip settings. The revised page also passed live checks for readable tournament labels and underestimation rates. The dashboard also loaded successfully in a private window.

### Dashboard Design & A/B Feedback

Reviewer 1, a former collegiate tennis player, preferred Plotly because its graph was larger. She found the wording difficult for beginners and wanted to know how often matches exceeded predictions. She chose surface-based estimates from her tennis experience, without citing an evaluation metric. Reviewer 2, a recreational tennis player, preferred React's visible values and chose the overall average using the similar 25.64-minute errors. Negative numbers and tournament codes confused her; she also requested a clearer recommendation.

I added plain-language metric definitions, explicit negative/positive explanations, full tournament names, an upfront recommendation, and underestimation rates. I clarified that the bars compare errors rather than match lengths and that filtering uses the menu. These changes address their reported difficulties without assuming the surface model wins.

Both forms recorded React first, so the comparison was not counterbalanced. Preferences split, and the written forms do not establish unreported behavior or task times. Independently, I used a decision-focused title, one accent color, baseline differences and sample sizes beside the KPIs. Participant roles and revision details are recorded in the feedback notes.
