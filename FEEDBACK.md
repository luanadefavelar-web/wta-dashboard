# Two-person dashboard feedback and revisions

## Source and scope

Summarized from two completed feedback forms. Public notes use anonymous reviewer labels and broad tennis experience; names, dates, schools and personal relationships are omitted. These are participant-reported responses, not a record of a facilitator observing clicks. Both forms record React as the first version; order was not counterbalanced. The same scheduling task and the five-second recall prompt were included in both forms. There has been no post-revision participant retest.

## Reviewer 1 — former collegiate tennis player

- **Relevance:** Former collegiate tennis player.
- **Order reported:** React, then Plotly.
- **Five-second recall:** Understood the dashboard as estimating match duration by surface.
- **Decision:** Preferred surface-based estimates based on her understanding of court speed, balls and rallies. She did not cite a performance metric supporting that decision. Her intuition should not be presented as evidence that Model B performs better.
- **Version preference:** Plotly, because the graph was larger.
- **Difficulty:** Did not understand the question about what she wanted to find first; described graph wording as unfriendly to beginners.
- **Filters:** Answered yes to whether the filters behaved as expected, without identifying which she used. Do not infer a specific filter sequence.
- **Hover:** Expected information to appear; preferred “Comparison + sample size” because a difference alone was insufficient. Did not explicitly describe the actual hover result.
- **Missing information:** Wanted the frequency of matches lasting longer than predicted.
- **Implemented responses:** Added plain-language metric definitions and direction explanations; retained contextual tooltips; added two underestimation-frequency measures and a prominent main-dashboard section. Kept the larger Plotly comparison view available. Main chart remains React, supported by the second participant's preference.

## Reviewer 2 — recreational tennis player

- **Relevance:** Recreational tennis player.
- **Order reported:** React, then Plotly.
- **Five-second recall:** The two models looked almost the same.
- **Decision and evidence:** Chose one overall average because both models missed by about 25.64 minutes on average.
- **Version preference:** React, because the differences were printed beside the bars. A version-preference answer also appeared under the question about what she wanted to find first; it does not establish her first search task.
- **Difficulty:** Initially did not understand why a negative value was good. Tournament codes were unclear.
- **Filters:** Tried all three surfaces; did not use tournament level because she did not understand the codes.
- **Hover/click:** Expected a bar click to select a surface; it did not, so she used the Surface menu. Preferred contextual details because sample size helped her judge the result.
- **Missing information:** Requested a simple recommendation and reason.
- **Implemented responses:** Added explicit left/negative and right/positive meanings, spelled out tournament categories in the menu, placed the full-set recommendation above the KPIs, and clarified that users should filter with the Surface menu. Bar-click filtering was not added.

## Revisions and validation

1. Added a readable `tournament_label` dimension and used it consistently in all four evaluation dashboards' filters.
2. Explained MAE, RMSE and percentage points near the scorecards.
3. Clarified that bars compare prediction errors, not actual match lengths. Negative means the surface model makes smaller mistakes; positive means the overall-average model makes smaller mistakes.
4. Kept comparison + sample size as the default mouse-over, as both participants preferred it.
5. Added `longer_than_pred_a` and `longer_than_pred_b`, using actual minutes strictly greater than the frozen prediction, divided by the selected valid test sample. Ties do not count; empty selections return null.
6. Added an upfront recommendation based on the full test set, explicitly separated from filtered evidence.

The underestimation counts independently verify as 1,168/2,589 for A (45.11%) and 1,170/2,589 for B (45.19%). This is match-duration underestimation, not a measured frequency of tournament delays. No schedule buffers, changeover times, or court-assignment policy were modeled.

## Remaining limitations

Both participants started with React, so ordering could influence preferences. Preferences split rather than producing a unanimous winning layer. Feedback was received in forms; unreported behavior and exact task times are unknown. The user subsequently confirmed that the dashboard works in a private window. A post-revision participant retest has not been documented.
