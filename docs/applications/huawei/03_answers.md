# Answers

Every query here was run on MariaDB 10.4 (the version in your XAMPP), and the result tables are its real output. The syntax is meant for MySQL 8 as well, but there was no MySQL 8 here to test on.

If a window-function query gives **error 1140** in MariaDB, strict grouping mode is on and MariaDB 10.4 is wrongly rejecting it. Run `SET SESSION sql_mode = ;` and try again.

## A. The exact question from the photo

### 1. **Output 1.** For 2026-12-16, show date, division, district, thana, unique user count and total traffic (MB) of target users in Gulshan.

```sql
SELECT u.stat_date AS `DATE`,
       l.DIVISION_NAME AS DIVISION,
       l.DISTRICT_NAME AS DISTRICT,
       l.THANA_NAME AS THANA,
       COUNT(DISTINCT u.msisdn) AS UNIQUE_USER_COUNT,
       SUM(u.total_traffic_mb) AS TOTAL_TRAFFIC_MB
FROM `default`.dw_final_user_label_w u
JOIN nethouse.dim_loc_cgisai l ON l.cgisai = u.cgisai
WHERE l.THANA_NAME = 'Gulshan'
  AND u.terminal_rat = 5
  AND u.user_rat = 4
  AND u.is_robi_user = 1
  AND u.stat_date = '2026-12-16'
GROUP BY u.stat_date, l.DIVISION_NAME, l.DISTRICT_NAME, l.THANA_NAME;
```

| DATE | DIVISION | DISTRICT | THANA | UNIQUE_USER_COUNT | TOTAL_TRAFFIC_MB |
|---|---|---|---|---|---|
| 2026-12-16 | Dhaka | Dhaka | Gulshan | 8 | 6450 |

The blanks are **8** users and **6450** MB. Check by hand: 400+1200+1100+950+850+750+650+550. Say why you used `COUNT(DISTINCT)`: a user can appear in several cells. The photo does not state the `is_robi_user = 1` filter, so say it is your assumption; it changes nothing here.

### 2. **Output 2 (blurred in the photo).** It looks like "top 10 users' total traffic (MB)" per thana. For 2026-12-16, find the combined traffic of the top 10 target users in Gulshan.

```sql
WITH user_traffic AS (
  SELECT l.THANA_NAME, u.msisdn, SUM(u.total_traffic_mb) AS traffic_mb
  FROM `default`.dw_final_user_label_w u
  JOIN nethouse.dim_loc_cgisai l ON l.cgisai = u.cgisai
  WHERE l.THANA_NAME = 'Gulshan' AND u.terminal_rat = 5 AND u.user_rat = 4
    AND u.is_robi_user = 1 AND u.stat_date = '2026-12-16'
  GROUP BY l.THANA_NAME, u.msisdn
), ranked AS (
  SELECT THANA_NAME, msisdn, traffic_mb,
         ROW_NUMBER() OVER (PARTITION BY THANA_NAME ORDER BY traffic_mb DESC, msisdn) AS rn
  FROM user_traffic
)
SELECT THANA_NAME AS THANA, SUM(traffic_mb) AS TOP_10_USERS_TRAFFIC_MB
FROM ranked
WHERE rn <= 10
GROUP BY THANA_NAME;
```

| THANA | TOP_10_USERS_TRAFFIC_MB |
|---|---|
| Gulshan | 6450 |

This is my best reading of a blurred heading, so confirm the wording if you get it. Only 8 users qualify on that date, so the top 10 equals the full total. Pointing that out shows you checked the data. Pattern to remember: **aggregate per user, rank, filter, aggregate again**.

### 3. Same as Output 1, but one row per date.

```sql
SELECT u.stat_date, COUNT(DISTINCT u.msisdn) AS users, SUM(u.total_traffic_mb) AS traffic_mb
FROM `default`.dw_final_user_label_w u
JOIN nethouse.dim_loc_cgisai l ON l.cgisai = u.cgisai
WHERE l.THANA_NAME = 'Gulshan' AND u.terminal_rat = 5 AND u.user_rat = 4
GROUP BY u.stat_date
ORDER BY u.stat_date;
```

| stat_date | users | traffic_mb |
|---|---|---|
| 2026-12-15 | 2 | 750 |
| 2026-12-16 | 8 | 6450 |

### 4. List the top 3 target users in Gulshan on 2026-12-16 by traffic, with their site name.

```sql
SELECT u.msisdn, l.site_name, u.total_traffic_mb
FROM `default`.dw_final_user_label_w u
JOIN nethouse.dim_loc_cgisai l ON l.cgisai = u.cgisai
WHERE l.THANA_NAME = 'Gulshan' AND u.terminal_rat = 5 AND u.user_rat = 4
  AND u.stat_date = '2026-12-16'
ORDER BY u.total_traffic_mb DESC
LIMIT 3;
```

| msisdn | site_name | total_traffic_mb |
|---|---|---|
| 880171000009 | GUL001 | 1200 |
| 880171000010 | GUL004 | 1100 |
| 880171000011 | GUL005 | 950 |

`LIMIT` is fine for one overall top 3. For a top 3 **per group**, use a window function (see section D).

## B. Filtering and grouping

### 5. How many rows and how many unique users are there per date?

```sql
SELECT stat_date, COUNT(*) AS row_count, COUNT(DISTINCT msisdn) AS users
FROM `default`.dw_final_user_label_w
GROUP BY stat_date
ORDER BY stat_date;
```

| stat_date | row_count | users |
|---|---|---|
| 2026-12-15 | 4 | 4 |
| 2026-12-16 | 11 | 11 |

### 6. Show users with traffic between 500 and 900 MB, highest first.

```sql
SELECT msisdn, total_traffic_mb
FROM `default`.dw_final_user_label_w
WHERE total_traffic_mb BETWEEN 500 AND 900
ORDER BY total_traffic_mb DESC;
```

| msisdn | total_traffic_mb |
|---|---|
| 880171000007 | 900 |
| 880171000012 | 850 |
| 880171000002 | 800 |
| 880171000013 | 750 |
| 880171000005 | 700 |
| 880171000014 | 650 |
| 880171000008 | 600 |
| 880171000015 | 550 |
| 880171000001 | 500 |

`BETWEEN` includes both ends, so 500 and 900 are in the result.

### 7. Show total, average, minimum and maximum traffic by the network used (`user_rat`).

```sql
SELECT user_rat, SUM(total_traffic_mb) AS total_mb, ROUND(AVG(total_traffic_mb), 2) AS avg_mb,
       MIN(total_traffic_mb) AS min_mb, MAX(total_traffic_mb) AS max_mb
FROM `default`.dw_final_user_label_w
GROUP BY user_rat;
```

| user_rat | total_mb | avg_mb | min_mb | max_mb |
|---|---|---|---|---|
| 4 | 8800 | 676.92 | 250 | 1200 |
| 5 | 1700 | 850.00 | 800 | 900 |

### 8. Which cells have more than 2 users? Show the cell and the count.

```sql
SELECT cgisai, COUNT(DISTINCT msisdn) AS users
FROM `default`.dw_final_user_label_w
GROUP BY cgisai
HAVING COUNT(DISTINCT msisdn) > 2
ORDER BY users DESC, cgisai;
```

| cgisai | users |
|---|---|
| CGI001 | 5 |
| CGI005 | 3 |
| CGI006 | 3 |

`WHERE` filters rows before grouping. `HAVING` filters groups after it.

### 9. Label each user as "On 5G", "5G phone on 4G" or "4G phone", and count each label.

```sql
SELECT CASE
         WHEN terminal_rat = 5 AND user_rat = 5 THEN 'On 5G'
         WHEN terminal_rat = 5 AND user_rat = 4 THEN '5G phone on 4G'
         ELSE '4G phone'
       END AS segment,
       COUNT(DISTINCT msisdn) AS users
FROM `default`.dw_final_user_label_w
GROUP BY segment
ORDER BY users DESC;
```

| segment | users |
|---|---|
| 5G phone on 4G | 12 |
| On 5G | 2 |
| 4G phone | 1 |

MySQL lets you group by a column alias. Some other databases do not.

### 10. In one row, show the number of 5G phone users, how many of them are on 5G, and the percentage.

```sql
SELECT COUNT(DISTINCT CASE WHEN terminal_rat = 5 THEN msisdn END) AS phone_5g_users,
       COUNT(DISTINCT CASE WHEN terminal_rat = 5 AND user_rat = 5 THEN msisdn END) AS on_5g_users,
       ROUND(100.0 * COUNT(DISTINCT CASE WHEN terminal_rat = 5 AND user_rat = 5 THEN msisdn END)
             / NULLIF(COUNT(DISTINCT CASE WHEN terminal_rat = 5 THEN msisdn END), 0), 2) AS pct_on_5g
FROM `default`.dw_final_user_label_w;
```

| phone_5g_users | on_5g_users | pct_on_5g |
|---|---|---|
| 14 | 2 | 14.29 |

This is **conditional aggregation**, which comes up in most KPI work. `NULLIF(x, 0)` avoids dividing by zero.

## C. Joins

### 11. Show unique users and total traffic per thana.

```sql
SELECT l.THANA_NAME, COUNT(DISTINCT u.msisdn) AS users, SUM(u.total_traffic_mb) AS traffic_mb
FROM `default`.dw_final_user_label_w u
JOIN nethouse.dim_loc_cgisai l ON l.cgisai = u.cgisai
GROUP BY l.THANA_NAME;
```

| THANA_NAME | users | traffic_mb |
|---|---|---|
| Banani | 2 | 1300 |
| Gulshan | 13 | 9200 |

### 12. List every cell with its number of target users on 2026-12-16, including cells with zero.

```sql
SELECT l.THANA_NAME, l.cgisai, COUNT(DISTINCT u.msisdn) AS target_users
FROM nethouse.dim_loc_cgisai l
LEFT JOIN `default`.dw_final_user_label_w u
       ON u.cgisai = l.cgisai
      AND u.terminal_rat = 5 AND u.user_rat = 4
      AND u.stat_date = '2026-12-16'
GROUP BY l.THANA_NAME, l.cgisai
ORDER BY target_users DESC, l.cgisai;
```

| THANA_NAME | cgisai | target_users |
|---|---|---|
| Gulshan | CGI001 | 3 |
| Gulshan | CGI005 | 3 |
| Gulshan | CGI006 | 2 |
| Banani | CGI004 | 1 |
| Banani | CGI007 | 1 |
| Gulshan | CGI002 | 0 |
| Gulshan | CGI003 | 0 |

**Classic trap:** the `u` conditions must be in `ON`. In `WHERE`, they remove the unmatched rows and turn the `LEFT JOIN` into an `INNER JOIN`.

### 13. Which cells had no users at all on 2026-12-16?

```sql
SELECT l.cgisai, l.cell_name
FROM nethouse.dim_loc_cgisai l
LEFT JOIN `default`.dw_final_user_label_w u ON u.cgisai = l.cgisai AND u.stat_date = '2026-12-16'
WHERE u.cgisai IS NULL;
```

| cgisai | cell_name |
|---|---|
| CGI002 | GUL002A |
| CGI003 | GUL003A |

This is an **anti-join**. `NOT EXISTS` also works. Be careful with `NOT IN`: one NULL in the subquery makes it return nothing.

### 14. **Practice data.** Find users whose cell is missing from the location table.

```sql
SELECT u.msisdn, u.cgisai, u.total_traffic_mb
FROM `default`.user_label_practice u
LEFT JOIN nethouse.dim_loc_cgisai l ON l.cgisai = u.cgisai
WHERE l.cgisai IS NULL;
```

| msisdn | cgisai | total_traffic_mb |
|---|---|---|
| 880171000016 | CGI999 | 500 |

An `INNER JOIN` would silently drop this traffic. Always check for unmatched keys before you report totals.

### 15. How would you prove the location table has only one row per `cgisai`, and why does it matter?

```sql
SELECT cgisai, COUNT(*) AS row_count
FROM nethouse.dim_loc_cgisai
GROUP BY cgisai
HAVING COUNT(*) > 1;
```

*(no rows)*

No rows means the key is unique. If a cell appeared twice, the join would double its traffic. `COUNT(DISTINCT msisdn)` would still look right, so only the `SUM` would be wrong.

### 16. Compare thanas in columns: one row per date, with Gulshan and Banani traffic side by side.

```sql
SELECT u.stat_date,
       SUM(CASE WHEN l.THANA_NAME = 'Gulshan' THEN u.total_traffic_mb ELSE 0 END) AS gulshan_mb,
       SUM(CASE WHEN l.THANA_NAME = 'Banani' THEN u.total_traffic_mb ELSE 0 END) AS banani_mb
FROM `default`.dw_final_user_label_w u
JOIN nethouse.dim_loc_cgisai l ON l.cgisai = u.cgisai
GROUP BY u.stat_date;
```

| stat_date | gulshan_mb | banani_mb |
|---|---|---|
| 2026-12-15 | 1850 | 0 |
| 2026-12-16 | 7350 | 1300 |

MySQL has no `PIVOT` keyword, so you pivot with `CASE`.

## D. Subqueries, CTEs and window functions

### 17. Which users used more traffic than the overall average?

```sql
SELECT msisdn, total_traffic_mb
FROM `default`.dw_final_user_label_w
WHERE total_traffic_mb > (SELECT AVG(total_traffic_mb) FROM `default`.dw_final_user_label_w)
ORDER BY total_traffic_mb DESC;
```

| msisdn | total_traffic_mb |
|---|---|
| 880171000009 | 1200 |
| 880171000010 | 1100 |
| 880171000011 | 950 |
| 880171000007 | 900 |
| 880171000012 | 850 |
| 880171000002 | 800 |
| 880171000013 | 750 |

The average is 700, so the user with exactly 700 is not included.

### 18. Which users used more than the average **of their own thana**?

```sql
SELECT THANA_NAME, msisdn, total_traffic_mb, ROUND(thana_avg, 2) AS thana_avg
FROM (
  SELECT l.THANA_NAME, u.msisdn, u.total_traffic_mb,
         AVG(u.total_traffic_mb) OVER (PARTITION BY l.THANA_NAME) AS thana_avg
  FROM `default`.dw_final_user_label_w u
  JOIN nethouse.dim_loc_cgisai l ON l.cgisai = u.cgisai
) t
WHERE total_traffic_mb > thana_avg
ORDER BY THANA_NAME, total_traffic_mb DESC;
```

| THANA_NAME | msisdn | total_traffic_mb | thana_avg |
|---|---|---|---|
| Banani | 880171000005 | 700 | 650.00 |
| Gulshan | 880171000009 | 1200 | 707.69 |
| Gulshan | 880171000010 | 1100 | 707.69 |
| Gulshan | 880171000011 | 950 | 707.69 |
| Gulshan | 880171000007 | 900 | 707.69 |
| Gulshan | 880171000012 | 850 | 707.69 |
| Gulshan | 880171000002 | 800 | 707.69 |
| Gulshan | 880171000013 | 750 | 707.69 |

You cannot use a window function in `WHERE`, so wrap it in a subquery or CTE.

### 19. Find the second highest traffic value.

```sql
SELECT MAX(total_traffic_mb) AS second_highest
FROM `default`.dw_final_user_label_w
WHERE total_traffic_mb < (SELECT MAX(total_traffic_mb) FROM `default`.dw_final_user_label_w);
```

| second_highest |
|---|
| 1100 |

For the Nth highest, use `DENSE_RANK()` and filter on N.

### 20. Top 2 users by traffic in each thana.

```sql
SELECT THANA_NAME, msisdn, total_traffic_mb, rn
FROM (
  SELECT l.THANA_NAME, u.msisdn, u.total_traffic_mb,
         ROW_NUMBER() OVER (PARTITION BY l.THANA_NAME ORDER BY u.total_traffic_mb DESC) AS rn
  FROM `default`.dw_final_user_label_w u
  JOIN nethouse.dim_loc_cgisai l ON l.cgisai = u.cgisai
) t
WHERE rn <= 2
ORDER BY THANA_NAME, rn;
```

| THANA_NAME | msisdn | total_traffic_mb | rn |
|---|---|---|---|
| Banani | 880171000005 | 700 | 1 |
| Banani | 880171000008 | 600 | 2 |
| Gulshan | 880171000009 | 1200 | 1 |
| Gulshan | 880171000010 | 1100 | 2 |

"Top N per group" is one of the most common window-function questions.

### 21. **Practice data.** Show `ROW_NUMBER`, `RANK` and `DENSE_RANK` side by side for traffic on 2026-12-16 of 850 MB or more, and explain the difference.

```sql
SELECT msisdn, total_traffic_mb,
       ROW_NUMBER() OVER (ORDER BY total_traffic_mb DESC) AS row_num,
       RANK()       OVER (ORDER BY total_traffic_mb DESC) AS rnk,
       DENSE_RANK() OVER (ORDER BY total_traffic_mb DESC) AS dense_rnk
FROM `default`.user_label_practice
WHERE stat_date = '2026-12-16' AND total_traffic_mb >= 850
ORDER BY row_num;
```

| msisdn | total_traffic_mb | row_num | rnk | dense_rnk |
|---|---|---|---|---|
| 880171000017 | 5000 | 1 | 1 | 1 |
| 880171000009 | 1200 | 2 | 2 | 2 |
| 880171000009 | 1200 | 3 | 2 | 2 |
| 880171000010 | 1100 | 4 | 4 | 3 |
| 880171000011 | 950 | 5 | 5 | 4 |
| 880171000007 | 900 | 6 | 6 | 5 |
| 880171000012 | 850 | 7 | 7 | 6 |

On a tie, `ROW_NUMBER` still counts up, `RANK` repeats and then skips, and `DENSE_RANK` repeats without skipping. Do not name a column `rank`: it is reserved in MySQL 8.

### 22. What percentage of total traffic does each cell carry?

```sql
SELECT cgisai, SUM(total_traffic_mb) AS traffic_mb,
       ROUND(100.0 * SUM(total_traffic_mb) / SUM(SUM(total_traffic_mb)) OVER (), 2) AS pct
FROM `default`.dw_final_user_label_w
GROUP BY cgisai
ORDER BY pct DESC;
```

| cgisai | traffic_mb | pct |
|---|---|---|
| CGI001 | 3350 | 31.90 |
| CGI006 | 2500 | 23.81 |
| CGI005 | 2250 | 21.43 |
| CGI002 | 800 | 7.62 |
| CGI004 | 700 | 6.67 |
| CGI007 | 600 | 5.71 |
| CGI003 | 300 | 2.86 |

`SUM(SUM(x)) OVER ()` adds up the group totals. The same pattern is in Q12 of the PDF.

### 23. Show a running total of traffic on 2026-12-16 from the heaviest user down, with the cumulative percentage.

```sql
SELECT msisdn, total_traffic_mb,
       SUM(total_traffic_mb) OVER (ORDER BY total_traffic_mb DESC, msisdn
                                   ROWS UNBOUNDED PRECEDING) AS running_mb,
       ROUND(100.0 * SUM(total_traffic_mb) OVER (ORDER BY total_traffic_mb DESC, msisdn
                                   ROWS UNBOUNDED PRECEDING)
             / SUM(total_traffic_mb) OVER (), 2) AS cumulative_pct
FROM `default`.dw_final_user_label_w
WHERE stat_date = '2026-12-16'
ORDER BY total_traffic_mb DESC, msisdn;
```

| msisdn | total_traffic_mb | running_mb | cumulative_pct |
|---|---|---|---|
| 880171000009 | 1200 | 1200 | 13.87 |
| 880171000010 | 1100 | 2300 | 26.59 |
| 880171000011 | 950 | 3250 | 37.57 |
| 880171000007 | 900 | 4150 | 47.98 |
| 880171000012 | 850 | 5000 | 57.80 |
| 880171000013 | 750 | 5750 | 66.47 |
| 880171000005 | 700 | 6450 | 74.57 |
| 880171000014 | 650 | 7100 | 82.08 |
| 880171000008 | 600 | 7700 | 89.02 |
| 880171000015 | 550 | 8250 | 95.38 |
| 880171000006 | 400 | 8650 | 100.00 |

Useful for "how many users make up 80% of traffic?"

### 24. Split the 2026-12-16 users into 4 equal groups by traffic.

```sql
SELECT msisdn, total_traffic_mb, NTILE(4) OVER (ORDER BY total_traffic_mb DESC) AS quartile
FROM `default`.dw_final_user_label_w
WHERE stat_date = '2026-12-16'
ORDER BY total_traffic_mb DESC;
```

| msisdn | total_traffic_mb | quartile |
|---|---|---|
| 880171000009 | 1200 | 1 |
| 880171000010 | 1100 | 1 |
| 880171000011 | 950 | 1 |
| 880171000007 | 900 | 2 |
| 880171000012 | 850 | 2 |
| 880171000013 | 750 | 2 |
| 880171000005 | 700 | 3 |
| 880171000014 | 650 | 3 |
| 880171000008 | 600 | 3 |
| 880171000015 | 550 | 4 |
| 880171000006 | 400 | 4 |

With 11 users, the first groups get the extra rows: 3, 3, 3, 2.

## E. Messy data and trends (practice data)

### 25. Find exact duplicate rows.

```sql
SELECT msisdn, cgisai, stat_date, user_rat, terminal_rat, total_traffic_mb, COUNT(*) AS copies
FROM `default`.user_label_practice
GROUP BY msisdn, cgisai, stat_date, user_rat, terminal_rat, total_traffic_mb
HAVING COUNT(*) > 1;
```

| msisdn | cgisai | stat_date | user_rat | terminal_rat | total_traffic_mb | copies |
|---|---|---|---|---|---|---|
| 880171000009 | CGI001 | 2026-12-16 | 4 | 5 | 1200 | 2 |

### 26. Redo Output 1 for 2026-12-16 on the messy table, handling duplicates and non-Robi users.

```sql
WITH clean AS (
  SELECT DISTINCT cgisai, msisdn, user_rat, terminal_rat, total_traffic_mb, stat_date
  FROM `default`.user_label_practice
  WHERE is_robi_user = 1 AND stat_date = '2026-12-16'
)
SELECT l.THANA_NAME, COUNT(DISTINCT c.msisdn) AS users, SUM(c.total_traffic_mb) AS traffic_mb
FROM clean c
JOIN nethouse.dim_loc_cgisai l ON l.cgisai = c.cgisai
WHERE l.THANA_NAME = 'Gulshan' AND c.terminal_rat = 5 AND c.user_rat = 4
GROUP BY l.THANA_NAME;
```

| THANA_NAME | users | traffic_mb |
|---|---|---|
| Gulshan | 12 | 7600 |

Without the clean-up you would report 13 users and 13,800 MB. `DISTINCT` is only safe if two identical rows are truly a duplicate, so say you would confirm that with the data owner.

### 27. What do `COUNT(*)`, `COUNT(total_traffic_mb)` and `AVG` do with NULL? Show it for cell CGI006 on 2026-12-16.

```sql
SELECT COUNT(*) AS all_rows,
       COUNT(total_traffic_mb) AS non_null_rows,
       ROUND(AVG(total_traffic_mb), 2) AS avg_ignoring_null,
       ROUND(AVG(COALESCE(total_traffic_mb, 0)), 2) AS avg_null_as_zero
FROM `default`.user_label_practice
WHERE cgisai = 'CGI006' AND stat_date = '2026-12-16';
```

| all_rows | non_null_rows | avg_ignoring_null | avg_null_as_zero |
|---|---|---|---|
| 4 | 3 | 833.33 | 625.00 |

Ask what NULL means: "no usage" (treat as 0) or "not measured" (leave out).

### 28. Which users appear on more than one date?

```sql
SELECT msisdn, COUNT(DISTINCT stat_date) AS days, MIN(stat_date) AS first_day, MAX(stat_date) AS last_day
FROM `default`.user_label_practice
GROUP BY msisdn
HAVING COUNT(DISTINCT stat_date) > 1
ORDER BY days DESC, msisdn;
```

| msisdn | days | first_day | last_day |
|---|---|---|---|
| 880171000001 | 3 | 2026-12-15 | 2026-12-17 |
| 880171000002 | 2 | 2026-12-15 | 2026-12-16 |
| 880171000003 | 2 | 2026-12-15 | 2026-12-16 |
| 880171000009 | 2 | 2026-12-16 | 2026-12-17 |
| 880171000010 | 2 | 2026-12-16 | 2026-12-17 |
| 880171000011 | 2 | 2026-12-16 | 2026-12-17 |

### 29. Which users moved from 4G to 5G between one date and their next?

```sql
WITH daily AS (
  SELECT msisdn, stat_date, MAX(user_rat) AS rat
  FROM `default`.user_label_practice
  GROUP BY msisdn, stat_date
), changes AS (
  SELECT msisdn, stat_date, rat,
         LAG(rat) OVER (PARTITION BY msisdn ORDER BY stat_date) AS prev_rat
  FROM daily
)
SELECT msisdn, stat_date, prev_rat, rat
FROM changes
WHERE prev_rat = 4 AND rat = 5;
```

| msisdn | stat_date | prev_rat | rat |
|---|---|---|---|
| 880171000001 | 2026-12-17 | 4 | 5 |
| 880171000011 | 2026-12-17 | 4 | 5 |

Swap the numbers to find users who dropped from 5G to 4G (user ...002). `LAG` looks at the previous row; `LEAD` looks at the next one.

### 30. Which users changed from a 4G phone to a 5G phone?

```sql
SELECT a.msisdn, a.stat_date AS had_4g_phone, b.stat_date AS has_5g_phone
FROM `default`.user_label_practice a
JOIN `default`.user_label_practice b ON b.msisdn = a.msisdn AND b.stat_date > a.stat_date
WHERE a.terminal_rat = 4 AND b.terminal_rat = 5;
```

| msisdn | had_4g_phone | has_5g_phone |
|---|---|---|
| 880171000003 | 2026-12-15 | 2026-12-16 |

This one is a **self-join**.

### 31. Show daily traffic and the day-over-day change in percent, for Robi users with duplicates removed.

```sql
WITH daily AS (
  SELECT stat_date, SUM(total_traffic_mb) AS traffic_mb
  FROM (SELECT DISTINCT * FROM `default`.user_label_practice WHERE is_robi_user = 1) d
  GROUP BY stat_date
)
SELECT stat_date, traffic_mb,
       LAG(traffic_mb) OVER (ORDER BY stat_date) AS prev_mb,
       ROUND(100.0 * (traffic_mb - LAG(traffic_mb) OVER (ORDER BY stat_date))
             / LAG(traffic_mb) OVER (ORDER BY stat_date), 2) AS change_pct
FROM daily
ORDER BY stat_date;
```

| stat_date | traffic_mb | prev_mb | change_pct |
|---|---|---|---|
| 2026-12-15 | 1850 | NULL | NULL |
| 2026-12-16 | 10300 | 1850 | 456.76 |
| 2026-12-17 | 4500 | 10300 | -56.31 |

Same pattern as year-over-year growth in Q18 of the PDF.

### 32. Which users were active on 3 days in a row?

```sql
WITH days AS (
  SELECT DISTINCT msisdn, stat_date FROM `default`.user_label_practice
), numbered AS (
  SELECT msisdn, stat_date,
         ROW_NUMBER() OVER (PARTITION BY msisdn ORDER BY stat_date) AS rn
  FROM days
), islands AS (
  SELECT msisdn, stat_date, DATE_SUB(stat_date, INTERVAL rn DAY) AS grp
  FROM numbered
)
SELECT msisdn, MIN(stat_date) AS from_date, MAX(stat_date) AS to_date, COUNT(*) AS days_in_row
FROM islands
GROUP BY msisdn, grp
HAVING COUNT(*) >= 3;
```

| msisdn | from_date | to_date | days_in_row |
|---|---|---|---|
| 880171000001 | 2026-12-15 | 2026-12-17 | 3 |

Known as **gaps and islands**. For consecutive dates, date minus row number stays the same, so they fall in one group.

### 33. Keep only the latest row for each user.

```sql
SELECT msisdn, stat_date, cgisai, user_rat, total_traffic_mb
FROM (
  SELECT p.*, ROW_NUMBER() OVER (PARTITION BY msisdn ORDER BY stat_date DESC) AS rn
  FROM `default`.user_label_practice p
) t
WHERE rn = 1
ORDER BY msisdn
LIMIT 5;
```

| msisdn | stat_date | cgisai | user_rat | total_traffic_mb |
|---|---|---|---|---|
| 880171000001 | 2026-12-17 | CGI005 | 5 | 700 |
| 880171000002 | 2026-12-16 | CGI002 | 4 | 650 |
| 880171000003 | 2026-12-16 | CGI003 | 4 | 200 |
| 880171000004 | 2026-12-15 | CGI001 | 4 | 250 |
| 880171000005 | 2026-12-16 | CGI004 | 4 | 700 |

`LIMIT 5` is only there to keep the output short.

## F. Explain it out loud

### 34. In what order does MySQL logically process a query?

`FROM` / `JOIN` → `WHERE` → `GROUP BY` → `HAVING` → window functions → `SELECT` → `DISTINCT` → `ORDER BY` → `LIMIT`. This is why you cannot use a window function, or an aggregate of the same query, in `WHERE`.

### 35. This query runs on hundreds of millions of rows and is slow. What do you do?

Run `EXPLAIN` first. Then filter early on `stat_date`, ideally with the table partitioned by date, and select only the columns you need. A composite index such as `(stat_date, terminal_rat, user_rat, cgisai)` helps, plus an index on the location table's `cgisai`. If the report is run daily, build a summary table.

### 36. Why is `WHERE DATE(created_at) = '2026-12-16'` slow on a DATETIME column?

Wrapping the column in a function usually stops MySQL from using a normal index on it. Use a range instead: `created_at >= '2026-12-16' AND created_at < '2026-12-17'`.

### 37. What is the difference between `UNION` and `UNION ALL`?

`UNION` removes duplicates, which costs extra work. `UNION ALL` keeps everything and is faster. Use `UNION ALL` unless you need the duplicates removed.

### 38. `DELETE`, `TRUNCATE` and `DROP`: what is the difference?

`DELETE` removes chosen rows and can be rolled back in a transaction. `TRUNCATE` empties the table quickly and cannot be rolled back in MySQL. `DROP` removes the table itself.

### 39. What do these telecom terms mean: MSISDN, RAT, CGI/SAI, ARPU, throughput?

**MSISDN**: the phone number with country code. **RAT**: Radio Access Technology (2G, 3G, 4G, 5G). **CGI / SAI**: Cell Global Identity / Service Area Identity, which identify the cell or area. **ARPU**: average revenue per user. **Throughput**: data speed actually achieved, e.g. Mbps.

### 40. Which table is the fact table and which is the dimension?

`dw_final_user_label_w` is the fact table (measurements per user and date). `dim_loc_cgisai` is the dimension (describes each cell). Together they form a simple star schema.

### 41. **Business question.** Why might a user with a 5G phone still be on 4G, and what would you recommend?

Possible reasons: no 5G coverage at their cell, weak indoor signal, 5G switched off on the phone, or a SIM or package without 5G. I would split the target users by cell. If a cell has other users on 5G, coverage exists, so send those users a settings or package campaign. If a cell has none, pass it to network planning, starting with the cells carrying the most traffic.
