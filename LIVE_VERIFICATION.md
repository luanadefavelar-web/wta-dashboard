# Live verification

The GitHub Pages deployment for commit `63631686e9f08e6bea48bf00c52fce6a767a756f` completed successfully.

Main dashboard: https://luanadefavelar-web.github.io/wta-dashboard/docs/evaluation.html

Browser observations confirmed:

- Full-set n=2,589; MAE A/B=25.64/25.64; within-30 A/B=65.66%/66.13%.
- Grass filter gives n=304, MAE A/B=24.83/24.42.
- Grand Slam filter gives n=505; resetting restores n=2,589.
- React, Plotly and Vega-Lite views render the same three surface differences.
- Each view supports compact and contextual mouse-over details. Contextual details include both model errors and sample size.

## Feedback revision verification

The deployment for commit `76cba8df2fa12999b7526372365e5bb37248403a` completed successfully. Two returned participant forms were summarized anonymously and incorporated into the dashboard and reflection; see FEEDBACK.md.

Live browser checks confirmed the upfront recommendation, metric glossary, plain-language error directions, and underestimation rates of 45.11% for A and 45.19% for B. The renamed Grand Slam (G) menu option selects 505 matches and shows underestimation rates of 39.21% and 40.00%. Removing it restores 2,589 matches. Visual inspection confirmed the revised main layout and chart labels are legible.

The user confirmed that the live dashboard works in an incognito/private window after being asked to check chart loading and filters. This is user-reported verification; no additional private-session interaction log was collected.

Multiple viewport sizes and a post-revision participant retest have not been documented. Technical verification does not substitute for participant feedback.
