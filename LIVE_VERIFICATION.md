# Live verification

The GitHub Pages deployment for commit `63631686e9f08e6bea48bf00c52fce6a767a756f` completed successfully.

Main dashboard: https://luanadefavelar-web.github.io/wta-dashboard/docs/evaluation.html

Browser observations confirmed:

- Full-set n=2,589; MAE A/B=25.64/25.64; within-30 A/B=65.66%/66.13%.
- Grass filter gives n=304, MAE A/B=24.83/24.42.
- Grand Slam filter gives n=505; resetting restores n=2,589.
- React, Plotly and Vega-Lite views render the same three surface differences.
- Each view supports compact and contextual mouse-over details. Contextual details include both model errors and sample size.

Still pending: testing in an explicit private/incognito window, multiple viewport sizes, two real participant feedback sessions, and a feedback-driven revision. No human feedback is represented by these technical checks.
