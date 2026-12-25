# Ranking: ROW_NUMBER, RANK and DENSE_RANK

All results are real output from MariaDB 10.4.

## Which one to use

| Function | Values 50, 40, 40, 30 become | Use it for |
|---|---|---|
| `ROW_NUMBER()` | 1, 2, 3, 4 | Exactly N rows; removing duplicates |
| `RANK()` | 1, 2, 2, 4 | Competition ranking; "top user, keep ties" |
| `DENSE_RANK()` | 1, 2, 2, 3 | "Nth highest **value**" |

**The pattern:** rank in a subquery, then filter outside it. You cannot put a window function in `WHERE`.

Do not name the column `rank`, `row_number` or `dense_rank`. They are reserved words in MySQL 8.

## Load this first

Paste it into the phpMyAdmin SQL tab. It has ties on purpose. You need the tables from [01_setup.sql](01_setup.sql) too.

```sql
USE hw_pdf;
DROP TABLE IF EXISTS rank_practice;
CREATE TABLE rank_practice (thana VARCHAR(20), msisdn VARCHAR(15), traffic_gb INT);
INSERT INTO rank_practice VALUES
('Gulshan','017xxxxxx01',50), ('Gulshan','017xxxxxx02',40), ('Gulshan','017xxxxxx03',40),
('Gulshan','017xxxxxx04',30), ('Gulshan','017xxxxxx05',20),
('Banani','017xxxxxx06',45), ('Banani','017xxxxxx07',45),
('Banani','017xxxxxx08',25), ('Banani','017xxxxxx09',10);
```

If a query gives error 1140, run `SET SESSION sql_mode = '';` together with it. That is a MariaDB 10.4 problem, not your mistake.

## Examples

### 1. The three functions side by side

```sql
SELECT msisdn, traffic_gb,
       ROW_NUMBER() OVER (ORDER BY traffic_gb DESC, msisdn) AS row_num,
       RANK()       OVER (ORDER BY traffic_gb DESC) AS rnk,
       DENSE_RANK() OVER (ORDER BY traffic_gb DESC) AS dense_rnk
FROM rank_practice
WHERE thana = 'Gulshan'
ORDER BY row_num;
```

| msisdn | traffic_gb | row_num | rnk | dense_rnk |
|---|---|---|---|---|
| 017xxxxxx01 | 50 | 1 | 1 | 1 |
| 017xxxxxx02 | 40 | 2 | 2 | 2 |
| 017xxxxxx03 | 40 | 3 | 2 | 2 |
| 017xxxxxx04 | 30 | 4 | 4 | 3 |
| 017xxxxxx05 | 20 | 5 | 5 | 4 |

Users 02 and 03 tie on 40. After the tie, `RANK` jumps to 4 and `DENSE_RANK` goes to 3.

### 2. Restart the ranking for each thana

```sql
SELECT thana, msisdn, traffic_gb,
       DENSE_RANK() OVER (PARTITION BY thana ORDER BY traffic_gb DESC) AS dense_rnk
FROM rank_practice
ORDER BY thana, dense_rnk, msisdn;
```

| thana | msisdn | traffic_gb | dense_rnk |
|---|---|---|---|
| Banani | 017xxxxxx06 | 45 | 1 |
| Banani | 017xxxxxx07 | 45 | 1 |
| Banani | 017xxxxxx08 | 25 | 2 |
| Banani | 017xxxxxx09 | 10 | 3 |
| Gulshan | 017xxxxxx01 | 50 | 1 |
| Gulshan | 017xxxxxx02 | 40 | 2 |
| Gulshan | 017xxxxxx03 | 40 | 2 |
| Gulshan | 017xxxxxx04 | 30 | 3 |
| Gulshan | 017xxxxxx05 | 20 | 4 |

`PARTITION BY` means "start again at 1 for each thana". Unlike `GROUP BY`, it keeps every row.

### 3. Second highest traffic value in each thana

```sql
SELECT DISTINCT thana, traffic_gb AS second_highest
FROM (
  SELECT thana, traffic_gb,
         DENSE_RANK() OVER (PARTITION BY thana ORDER BY traffic_gb DESC) AS dense_rnk
  FROM rank_practice
) t
WHERE dense_rnk = 2;
```

| thana | second_highest |
|---|---|
| Banani | 25 |
| Gulshan | 40 |

**Why not `RANK`?** Banani has two users tied for first, so its ranks go 1, 1, 3. There is no rank 2, and Banani would disappear from the result. For "Nth highest value", use `DENSE_RANK`.

### 4. Top user in each thana, keeping ties

```sql
SELECT thana, msisdn, traffic_gb
FROM (
  SELECT thana, msisdn, traffic_gb,
         RANK() OVER (PARTITION BY thana ORDER BY traffic_gb DESC) AS rnk
  FROM rank_practice
) t
WHERE rnk = 1
ORDER BY thana, msisdn;
```

| thana | msisdn | traffic_gb |
|---|---|---|
| Banani | 017xxxxxx06 | 45 |
| Banani | 017xxxxxx07 | 45 |
| Gulshan | 017xxxxxx01 | 50 |

Banani returns both tied users. `ROW_NUMBER` would drop one of them without telling you.

### 5. Exactly 2 users per thana

```sql
SELECT thana, msisdn, traffic_gb, rn
FROM (
  SELECT thana, msisdn, traffic_gb,
         ROW_NUMBER() OVER (PARTITION BY thana ORDER BY traffic_gb DESC, msisdn) AS rn
  FROM rank_practice
) t
WHERE rn <= 2
ORDER BY thana, rn;
```

| thana | msisdn | traffic_gb | rn |
|---|---|---|---|
| Banani | 017xxxxxx06 | 45 | 1 |
| Banani | 017xxxxxx07 | 45 | 2 |
| Gulshan | 017xxxxxx01 | 50 | 1 |
| Gulshan | 017xxxxxx02 | 40 | 2 |

`ROW_NUMBER` guarantees the number of rows. The extra `msisdn` in `ORDER BY` decides ties the same way every time. Gulshan's user 03 also has 40 but is left out, so ask whether ties matter.

### 6. Rank thanas by total traffic

```sql
SELECT thana, SUM(traffic_gb) AS total_gb,
       DENSE_RANK() OVER (ORDER BY SUM(traffic_gb) DESC) AS dense_rnk
FROM rank_practice
GROUP BY thana;
```

| thana | total_gb | dense_rnk |
|---|---|---|
| Banani | 125 | 2 |
| Gulshan | 180 | 1 |

You can rank an aggregate directly, because window functions run after `GROUP BY`.

### 7. Photo tables: rank cells by number of 5G-phone users on 4G

```sql
SELECT l.THANA_NAME, u.cgisai, COUNT(DISTINCT u.msisdn) AS target_users,
       RANK()       OVER (ORDER BY COUNT(DISTINCT u.msisdn) DESC) AS rnk,
       DENSE_RANK() OVER (ORDER BY COUNT(DISTINCT u.msisdn) DESC) AS dense_rnk
FROM `default`.dw_final_user_label_w u
JOIN nethouse.dim_loc_cgisai l ON l.cgisai = u.cgisai
WHERE u.terminal_rat = 5 AND u.user_rat = 4 AND u.stat_date = '2026-12-16'
GROUP BY l.THANA_NAME, u.cgisai
ORDER BY dense_rnk, u.cgisai;
```

| THANA_NAME | cgisai | target_users | rnk | dense_rnk |
|---|---|---|---|---|
| Gulshan | CGI001 | 3 | 1 | 1 |
| Gulshan | CGI005 | 3 | 1 | 1 |
| Gulshan | CGI006 | 2 | 3 | 2 |
| Banani | CGI004 | 1 | 4 | 3 |
| Banani | CGI007 | 1 | 4 | 3 |

A likely follow-up to the photo question: "which cells should we look at first?"

### 8. Second highest without window functions

```sql
SELECT DISTINCT traffic_gb
FROM rank_practice
ORDER BY traffic_gb DESC
LIMIT 1 OFFSET 1;
```

| traffic_gb |
|---|
| 45 |

`DISTINCT` handles ties, and `OFFSET 1` skips the highest. For the Nth highest, use `OFFSET N-1`. This works for one overall answer, not per group.

## Try these

1. Find the **third** highest traffic value in each thana.
2. Find the **lowest** traffic user in each thana.
3. From `q10_user_daily_traffic`, show each user's heaviest day.
4. From `q14_user_app_traffic`, find the top app on each date by total traffic.

## Answers to "Try these"

**1.** Find the **third** highest traffic value in each thana.

```sql
SELECT DISTINCT thana, traffic_gb AS third_highest
FROM (
  SELECT thana, traffic_gb,
         DENSE_RANK() OVER (PARTITION BY thana ORDER BY traffic_gb DESC) AS dense_rnk
  FROM rank_practice
) t
WHERE dense_rnk = 3;
```

| thana | third_highest |
|---|---|
| Banani | 10 |
| Gulshan | 30 |

**2.** Find the **lowest** traffic user in each thana.

```sql
SELECT thana, msisdn, traffic_gb
FROM (
  SELECT thana, msisdn, traffic_gb,
         RANK() OVER (PARTITION BY thana ORDER BY traffic_gb ASC) AS rnk
  FROM rank_practice
) t
WHERE rnk = 1;
```

| thana | msisdn | traffic_gb |
|---|---|---|
| Banani | 017xxxxxx09 | 10 |
| Gulshan | 017xxxxxx05 | 20 |

**3.** From `q10_user_daily_traffic`, show each user's heaviest day.

```sql
SELECT MSISDN, usage_date, Traffic_GB
FROM (
  SELECT MSISDN, usage_date, Traffic_GB,
         RANK() OVER (PARTITION BY MSISDN ORDER BY Traffic_GB DESC) AS rnk
  FROM q10_user_daily_traffic
) t
WHERE rnk = 1;
```

| MSISDN | usage_date | Traffic_GB |
|---|---|---|
| 017xxxxxx01 | 2026-05-13 | 5.00 |
| 017xxxxxx02 | 2026-05-11 | 2.40 |

**4.** From `q14_user_app_traffic`, find the top app on each date by total traffic.

```sql
SELECT usage_date, app_name, total_gb
FROM (
  SELECT usage_date, app_name, SUM(traffic_gb) AS total_gb,
         RANK() OVER (PARTITION BY usage_date ORDER BY SUM(traffic_gb) DESC) AS rnk
  FROM q14_user_app_traffic
  GROUP BY usage_date, app_name
) t
WHERE rnk = 1;
```

| usage_date | app_name | total_gb |
|---|---|---|
| 2026-05-10 | YouTube | 5.50 |
| 2026-05-11 | TikTok | 4.50 |

## Say it in the interview

> `ROW_NUMBER` gives every row its own number. `RANK` gives ties the same number and then skips. `DENSE_RANK` gives ties the same number and doesn't skip. So for the second highest value I use `DENSE_RANK`, because with `RANK` there may be no number 2.
