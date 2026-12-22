# Questions

Try each one before you open [03_answers.md](03_answers.md). Load [01_setup.sql](01_setup.sql) first.

Two table sets are used:

- **Photo data**: `default`.dw_final_user_label_w (call it `u`) and nethouse.dim_loc_cgisai (call it `l`). Join on `cgisai`.
- **Practice data**: `default`.user_label_practice. It has the same columns, plus rows I invented so there are repeat users, a duplicate, a NULL, an unknown cell and a non-Robi user.

**Target user** below means: `terminal_rat = 5` (phone supports 5G) and `user_rat = 4` (currently on 4G).

## A. The exact question from the photo

Practise these until you can write them without looking.

1. **Output 1.** For 2026-12-16, show date, division, district, thana, unique user count and total traffic (MB) of target users in Gulshan.
2. **Output 2 (blurred in the photo).** It looks like "top 10 users' total traffic (MB)" per thana. For 2026-12-16, find the combined traffic of the top 10 target users in Gulshan.
3. Same as Output 1, but one row per date.
4. List the top 3 target users in Gulshan on 2026-12-16 by traffic, with their site name.

## B. Filtering and grouping

5. How many rows and how many unique users are there per date?
6. Show users with traffic between 500 and 900 MB, highest first.
7. Show total, average, minimum and maximum traffic by the network used (`user_rat`).
8. Which cells have more than 2 users? Show the cell and the count.
9. Label each user as "On 5G", "5G phone on 4G" or "4G phone", and count each label.
10. In one row, show the number of 5G phone users, how many of them are on 5G, and the percentage.

## C. Joins

11. Show unique users and total traffic per thana.
12. List every cell with its number of target users on 2026-12-16, including cells with zero.
13. Which cells had no users at all on 2026-12-16?
14. **Practice data.** Find users whose cell is missing from the location table.
15. How would you prove the location table has only one row per `cgisai`, and why does it matter?
16. Compare thanas in columns: one row per date, with Gulshan and Banani traffic side by side.

## D. Subqueries, CTEs and window functions

17. Which users used more traffic than the overall average?
18. Which users used more than the average **of their own thana**?
19. Find the second highest traffic value.
20. Top 2 users by traffic in each thana.
21. **Practice data.** Show `ROW_NUMBER`, `RANK` and `DENSE_RANK` side by side for traffic on 2026-12-16 of 850 MB or more, and explain the difference.
22. What percentage of total traffic does each cell carry?
23. Show a running total of traffic on 2026-12-16 from the heaviest user down, with the cumulative percentage.
24. Split the 2026-12-16 users into 4 equal groups by traffic.

## E. Messy data and trends (practice data)

These test whether you check data before trusting it.

25. Find exact duplicate rows.
26. Redo Output 1 for 2026-12-16 on the messy table, handling duplicates and non-Robi users.
27. What do `COUNT(*)`, `COUNT(total_traffic_mb)` and `AVG` do with NULL? Show it for cell CGI006 on 2026-12-16.
28. Which users appear on more than one date?
29. Which users moved from 4G to 5G between one date and their next?
30. Which users changed from a 4G phone to a 5G phone?
31. Show daily traffic and the day-over-day change in percent, for Robi users with duplicates removed.
32. Which users were active on 3 days in a row?
33. Keep only the latest row for each user.

## F. Explain it out loud

Answer each in 2 to 4 sentences.

34. In what order does MySQL logically process a query?
35. This query runs on hundreds of millions of rows and is slow. What do you do?
36. Why is `WHERE DATE(created_at) = '2026-12-16'` slow on a DATETIME column?
37. What is the difference between `UNION` and `UNION ALL`?
38. `DELETE`, `TRUNCATE` and `DROP`: what is the difference?
39. What do these telecom terms mean: MSISDN, RAT, CGI/SAI, ARPU, throughput?
40. Which table is the fact table and which is the dimension?
41. **Business question.** Why might a user with a 5G phone still be on 4G, and what would you recommend?
