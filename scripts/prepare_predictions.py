"""Fit duration averages on 2016–2018; retain 2019 as held-out evaluation."""
from pathlib import Path
import duckdb

root = Path(__file__).resolve().parents[1]
con = duckdb.connect()
source = str(root / 'wta_matches_2015_2019.parquet').replace("'", "''")
output = str(root / 'docs/wta_predictions.parquet').replace("'", "''")
con.execute(f"CREATE VIEW matches AS SELECT *, year(tourney_date) AS match_year_num FROM read_parquet('{source}')")
con.execute(f"""
COPY (
 WITH training AS (
   SELECT avg(minutes) AS pred_a FROM matches
   WHERE match_year_num BETWEEN 2016 AND 2018 AND minutes > 0
 ), surface_training AS (
   SELECT surface, avg(minutes) AS surface_prediction FROM matches
   WHERE match_year_num BETWEEN 2016 AND 2018 AND minutes > 0 GROUP BY surface
 )
 SELECT m.*, t.pred_a, coalesce(s.surface_prediction, t.pred_a) AS pred_b,
   CASE WHEN match_year_num BETWEEN 2016 AND 2018 THEN 'Training'
        WHEN match_year_num = 2019 THEN 'Test' ELSE 'Excluded' END AS split
 FROM matches m CROSS JOIN training t LEFT JOIN surface_training s USING(surface)
) TO '{output}' (FORMAT PARQUET)
""")
print(con.sql("""SELECT count(*) AS test_n,
 avg(abs(pred_a-minutes)) AS a_mae, avg(abs(pred_b-minutes)) AS b_mae,
 sqrt(avg(pow(pred_a-minutes,2))) AS a_rmse,
 sqrt(avg(pow(pred_b-minutes,2))) AS b_rmse,
 avg(CASE WHEN abs(pred_a-minutes)<=30 THEN 1.0 ELSE 0 END) AS a_within_30,
 avg(CASE WHEN abs(pred_b-minutes)<=30 THEN 1.0 ELSE 0 END) AS b_within_30
 FROM read_parquet('""" + output + """') WHERE split='Test' AND minutes>0""").fetchdf().to_string(index=False))
