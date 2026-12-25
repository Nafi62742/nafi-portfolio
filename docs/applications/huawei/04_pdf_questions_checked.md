# The PDF's questions, checked

I tested the answers from [the PDF](source/Huawei_DA_Interview_SQL_Questions.pdf) on MariaDB 10.4 with `ONLY_FULL_GROUP_BY` on, which is a MySQL 8 default. (A few window-function queries ran with it off, because MariaDB 10.4 wrongly rejects them.) The PDF has 19 questions because **Q15 is missing**.

**Do not memorise these as printed:** Q4, Q9 and Q17 fail with an error. Q13 and Q19 run but do not fully answer the question. The others work.

Tables are in the `hw_pdf` database and named by question number, because the PDF reuses the same table name for different data.

## Q1. Users with multiple device models

**Correct.** `DISTINCT` matters: the same phone may be logged twice.

```sql
SELECT MSISDN
FROM q01_user_terminal
GROUP BY MSISDN
HAVING COUNT(DISTINCT Terminal_Model) > 1;
```

| MSISDN |
|---|
| 017xxxxxx01 |

## Q2. Second highest division by traffic

**Correct.** The PDF nests two `MAX` subqueries, which works. This version also handles "Nth highest".

```sql
SELECT Division, Data_Traffic_TB
FROM (
  SELECT Division, Data_Traffic_TB, DENSE_RANK() OVER (ORDER BY Data_Traffic_TB DESC) AS rnk
  FROM q02_division_traffic
) t
WHERE rnk = 2;
```

| Division | Data_Traffic_TB |
|---|---|
| Chittagoang | 7032.56 |

## Q3. Total traffic per user

**Correct for this data.** I added `COALESCE`, because `5 + NULL` is NULL and that whole row would be lost.

```sql
SELECT MSISDN,
       SUM(COALESCE(5G_Traffic_GB, 0) + COALESCE(4G_Traffic_GB, 0) + COALESCE(2G_Traffic_GB, 0)) AS Total_Traffic_GB
FROM q03_user_cell_traffic
GROUP BY MSISDN;
```

| MSISDN | Total_Traffic_GB |
|---|---|
| 017xxxxxx01 | 17.91 |
| 017xxxxxx02 | 18.09 |
| 017xxxxxx03 | 15.44 |

## Q4. Top 3 divisions by user count

**Fails as printed.** MySQL requires an alias on every subquery in `FROM`, and the PDF leaves it out. For a single overall top 3, `ORDER BY ... LIMIT 3` is enough.

The PDF's version:

```sql
SELECT * FROM (
SELECT Division, User_Count_Mn,
ROW_NUMBER() OVER (ORDER BY User_Count_Mn DESC) AS Row_No
FROM q04_division_usercount)
WHERE Row_No <= 3;
```

Error: `ERROR 1064 (42000)`

Use this:

```sql
SELECT Division, User_Count_Mn
FROM (
  SELECT Division, User_Count_Mn, ROW_NUMBER() OVER (ORDER BY User_Count_Mn DESC) AS Row_No
  FROM q04_division_usercount
) t
WHERE Row_No <= 3;
```

| Division | User_Count_Mn |
|---|---|
| Dhaka | 5.25 |
| Chittagoang | 3.66 |
| Sylhet | 2.14 |

## Q5. Unique users per cell

**Correct.** Plain `COUNT(MSISDN)` would give 4 for cell 4001.

```sql
SELECT Cell_ID, COUNT(DISTINCT MSISDN) AS Unique_User_Count
FROM q05_cell_user
GROUP BY Cell_ID;
```

| Cell_ID | Unique_User_Count |
|---|---|
| 4001 | 3 |
| 4002 | 3 |

## Q6. Average streaming throughput per user

**Correct.**

```sql
SELECT MSISDN, ROUND(AVG(Streaming_Throughput_Mbps), 2) AS Avg_Streaming_Throughput
FROM q06_user_streaming
GROUP BY MSISDN;
```

| MSISDN | Avg_Streaming_Throughput |
|---|---|
| 017xxxxxx01 | 13.90 |
| 017xxxxxx02 | 9.30 |
| 017xxxxxx03 | 20.10 |

## Q7. Most used terminal brand

**Correct.** `LIMIT 1` hides ties. If ties matter, use `RANK()` and keep rank 1.

```sql
SELECT Brand, COUNT(DISTINCT MSISDN) AS User_Count
FROM q07_user_terminal
GROUP BY Brand
ORDER BY User_Count DESC
LIMIT 1;
```

| Brand | User_Count |
|---|---|
| Samsung | 2 |

## Q8. Call duration and user count per thana

**Correct.** Sreepur has 2 rows but 1 user.

```sql
SELECT Thana, SUM(Call_Duration_Min) AS Total_Call_Duration_Min, COUNT(DISTINCT MSISDN) AS User_Count
FROM q08_user_traffic_thana
GROUP BY Thana;
```

| Thana | Total_Call_Duration_Min | User_Count |
|---|---|---|
| Gazipur | 32.90 | 2 |
| Sreepur | 18.80 | 1 |
| Tongi | 15.50 | 1 |

## Q9. Users above the average

**Fails as printed.** It uses `SUM` next to `MSISDN` with no `GROUP BY`. The question also says traffic in GB, but the table holds call minutes. My version compares each user's total with the average user total.

The PDF's version:

```sql
SELECT MSISDN, SUM(Call_Duration_Min) as Call_Duration_Min
FROM q09_user_traffic
WHERE Call_Duration_Min > (
  SELECT AVG(Call_Duration_Min) FROM q09_user_traffic
);
```

Error: `ERROR 1140 (42000)`

Use this:

```sql
SELECT MSISDN, SUM(Call_Duration_Min) AS Total_Min
FROM q09_user_traffic
GROUP BY MSISDN
HAVING SUM(Call_Duration_Min) > (
  SELECT AVG(user_total)
  FROM (SELECT SUM(Call_Duration_Min) AS user_total FROM q09_user_traffic GROUP BY MSISDN) t
);
```

| MSISDN | Total_Min |
|---|---|
| 017xxxxxx03 | 20.00 |

## Q10. 3-day moving average per user

**Correct.** `ROWS` counts rows, not days. If a user skips a day, it reaches further back than 3 days. Mention that.

```sql
SELECT MSISDN, usage_date, Traffic_GB,
       ROUND(AVG(Traffic_GB) OVER (PARTITION BY MSISDN ORDER BY usage_date
                                   ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS moving_avg
FROM q10_user_daily_traffic;
```

| MSISDN | usage_date | Traffic_GB | moving_avg |
|---|---|---|---|
| 017xxxxxx01 | 2026-05-10 | 2.50 | 2.50 |
| 017xxxxxx01 | 2026-05-11 | 3.00 | 2.75 |
| 017xxxxxx01 | 2026-05-12 | 4.50 | 3.33 |
| 017xxxxxx01 | 2026-05-13 | 5.00 | 4.17 |
| 017xxxxxx02 | 2026-05-10 | 1.20 | 1.20 |
| 017xxxxxx02 | 2026-05-11 | 2.40 | 1.80 |

## Q11. First and last usage date per user

**Correct.**

```sql
SELECT MSISDN, MIN(usage_date) AS First_Usage_Date, MAX(usage_date) AS Last_Usage_Date
FROM q10_user_daily_traffic
GROUP BY MSISDN;
```

| MSISDN | First_Usage_Date | Last_Usage_Date |
|---|---|---|
| 017xxxxxx01 | 2026-05-10 | 2026-05-13 |
| 017xxxxxx02 | 2026-05-10 | 2026-05-11 |

## Q12. App share of total traffic

**Correct.** TikTok has no traffic, so the inner join drops it. To show it at 0%, start from `app_info` and `LEFT JOIN`.

```sql
SELECT a.app_name, SUM(u.traffic_gb) AS Total_Traffic_GB,
       ROUND(100.0 * SUM(u.traffic_gb) / SUM(SUM(u.traffic_gb)) OVER (), 2) AS Traffic_Percentage
FROM q12_user_app_traffic u
JOIN q12_app_info a ON u.app_id = a.app_id
GROUP BY a.app_name
ORDER BY Traffic_Percentage DESC;
```

| app_name | Total_Traffic_GB | Traffic_Percentage |
|---|---|---|
| YouTube | 8.00 | 57.14 |
| Facebook | 6.00 | 42.86 |

## Q13. Users who used YouTube 7 days in a week

**Runs, but has a year-end bug.** The PDF groups by `YEAR()` and `WEEK()`, which splits the week that crosses New Year in two, so nobody can reach 7 days in it. `YEARWEEK(date, 1)` fixes that and starts weeks on Monday. For the final answer, add `HAVING COUNT(DISTINCT usage_date) = 7`. With the sample data that returns no rows, so I show the counts instead. Ask whether they mean a calendar week or any 7 days in a row.

```sql
SELECT MSISDN, YEARWEEK(usage_date, 1) AS year_week, COUNT(DISTINCT usage_date) AS days_used
FROM q13_user_app_usage
WHERE app_name = 'YouTube'
GROUP BY MSISDN, YEARWEEK(usage_date, 1)
ORDER BY MSISDN, year_week;
```

| MSISDN | year_week | days_used |
|---|---|---|
| 017xxxxxx01 | 202618 | 1 |
| 017xxxxxx01 | 202619 | 2 |
| 017xxxxxx02 | 202618 | 2 |
| 017xxxxxx02 | 202619 | 1 |

## Q14. Daily traffic per app

**Correct.**

```sql
SELECT usage_date, app_name, SUM(traffic_gb) AS Total_Traffic_GB
FROM q14_user_app_traffic
GROUP BY usage_date, app_name
ORDER BY usage_date, Total_Traffic_GB DESC;
```

| usage_date | app_name | Total_Traffic_GB |
|---|---|---|
| 2026-05-10 | YouTube | 5.50 |
| 2026-05-10 | Facebook | 1.20 |
| 2026-05-11 | TikTok | 4.50 |
| 2026-05-11 | Facebook | 2.80 |
| 2026-05-11 | YouTube | 1.50 |

## Q16. Top app by average download throughput

**Correct, but it lists every app.** To return only the winner, wrap it and keep `app_rank = 1`. Use total ÷ total as the question defines it, not the average of each row's ratio. Strictly, volume per session is not a speed, but follow their definition.

```sql
WITH app_agg AS (
  SELECT app_id, SUM(download_volume_mb) AS total_mb, SUM(sessions) AS total_sessions,
         SUM(download_volume_mb) / SUM(sessions) AS avg_throughput
  FROM q16_app_usage
  GROUP BY app_id
)
SELECT app_id, total_mb, total_sessions, ROUND(avg_throughput, 2) AS avg_throughput,
       RANK() OVER (ORDER BY avg_throughput DESC) AS app_rank
FROM app_agg
ORDER BY app_rank;
```

| app_id | total_mb | total_sessions | avg_throughput | app_rank |
|---|---|---|---|---|
| Youtube | 2100 | 14 | 150.00 | 1 |
| TikTok | 1000 | 7 | 142.86 | 2 |
| Facebook | 800 | 15 | 53.33 | 3 |

## Q17. Traffic percentage per app

**Fails as printed.** It uses `download_volume_mb`, but the table's column is `Traffic_mb`. The logic is fine once the name is fixed. My version is shorter.

The PDF's version:

```sql
WITH app_agg AS (
  SELECT app_id, SUM(download_volume_mb) AS total_traffic
  FROM q17_app_usage GROUP BY app_id
),
total AS (
  SELECT SUM(total_traffic) AS grand_total FROM app_agg
)
SELECT a.app_id, a.total_traffic,
  ROUND((a.total_traffic * 100.0) / t.grand_total, 2) AS traffic_percentage
FROM app_agg a CROSS JOIN total t ORDER BY traffic_percentage DESC;
```

Error: `ERROR 1054 (42S22)`

Use this:

```sql
SELECT App_id, SUM(Traffic_mb) AS total_traffic,
       ROUND(100.0 * SUM(Traffic_mb) / SUM(SUM(Traffic_mb)) OVER (), 2) AS traffic_percentage
FROM q17_app_usage
GROUP BY App_id
ORDER BY traffic_percentage DESC;
```

| App_id | total_traffic | traffic_percentage |
|---|---|---|
| YouTube | 2700 | 69.23 |
| Tiktok | 900 | 23.08 |
| FaceBook | 300 | 7.69 |

## Q18. Year-over-year 4G user growth

**Correct.** Growth is (this year − last year) ÷ last year. The first year is NULL because nothing comes before it.

```sql
WITH yearly AS (
  SELECT YEAR(usage_date) AS yr, COUNT(DISTINCT msisdn) AS active_users
  FROM q18_network_usage
  WHERE network_type = '4G'
  GROUP BY YEAR(usage_date)
)
SELECT yr, active_users, LAG(active_users) OVER (ORDER BY yr) AS prev_year_users,
       ROUND(100.0 * (active_users - LAG(active_users) OVER (ORDER BY yr))
             / LAG(active_users) OVER (ORDER BY yr), 2) AS yoy_growth_pct
FROM yearly;
```

| yr | active_users | prev_year_users | yoy_growth_pct |
|---|---|---|---|
| 2024 | 2 | NULL | NULL |
| 2025 | 1 | 2 | -50.00 |

## Q19. Rank apps within each protocol category each day

**Runs, but ignores "each day".** The PDF never groups or partitions by `usage_date`. The sample has one date, so its output looks right, but it would be wrong with two. Dropbox at 250 GB also looks like a data error (maybe MB), which is worth saying.

```sql
SELECT usage_date, protocol_category, app_name, SUM(traffic_gb) AS total_traffic_gb,
       RANK() OVER (PARTITION BY usage_date, protocol_category
                    ORDER BY SUM(traffic_gb) DESC) AS app_rank
FROM q19_app_usage
GROUP BY usage_date, protocol_category, app_name
ORDER BY usage_date, protocol_category, app_rank;
```

| usage_date | protocol_category | app_name | total_traffic_gb | app_rank |
|---|---|---|---|---|
| 2025-01-01 | FileAccess | Dropbox | 250.00 | 1 |
| 2025-01-01 | FileAccess | Google Drive | 2.00 | 2 |
| 2025-01-01 | Gaming | Free Fire | 4.00 | 1 |
| 2025-01-01 | Gaming | PUBG | 2.50 | 2 |
| 2025-01-01 | Streaming | YouTube | 9.30 | 1 |
| 2025-01-01 | Streaming | Netflix | 3.80 | 2 |
| 2025-01-01 | VOIP | IMO | 1.20 | 1 |
| 2025-01-01 | VOIP | WhatsApp Call | 0.90 | 2 |

## Q20. Apps with at least 20% of streaming traffic

**Correct.** The PDF uses a CTE with `HAVING`, which also works.

```sql
SELECT app_name, app_traffic, ROUND(pct, 2) AS traffic_percentage
FROM (
  SELECT app_name, SUM(traffic_gb) AS app_traffic,
         100.0 * SUM(traffic_gb) / SUM(SUM(traffic_gb)) OVER () AS pct
  FROM q20_app_usage
  WHERE protocol_category = 'Streaming'
  GROUP BY app_name
) t
WHERE pct >= 20
ORDER BY pct DESC;
```

| app_name | app_traffic | traffic_percentage |
|---|---|---|
| YouTube | 9.30 | 62.42 |
| Netflix | 3.80 | 25.50 |
