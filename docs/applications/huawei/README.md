# Huawei data analyst interview

**When:** Tuesday 22 December 2026, 5 pm

| File | What it is |
|---|---|
| [01_setup.sql](01_setup.sql) | Creates all the practice tables |
| [02_questions.md](02_questions.md) | Questions only, for practice |
| [03_answers.md](03_answers.md) | Queries, real results and what to say |
| [04_pdf_questions_checked.md](04_pdf_questions_checked.md) | The PDF's 19 questions, with its mistakes fixed |
| [05_cv_questions.md](05_cv_questions.md) | Questions about your CV, with draft answers to complete |
| [06_ranking.md](06_ranking.md) | `RANK`, `DENSE_RANK` and `ROW_NUMBER`, with exercises |
| [source/](source/) | The original PDF, the photo and the CV you sent |

## Study order

1. Load the tables: start MySQL in the XAMPP Control Panel, open phpMyAdmin, choose **Import** and pick `01_setup.sql`. It replaces any databases named `default`, `nethouse` or `hw_pdf`.
2. **Section A** (questions 1 to 4). Write Output 1 from memory at least three times.
3. **The PDF questions.** Start with Q4, Q9, Q13, Q17 and Q19, where the printed answer has a problem.
4. [06_ranking.md](06_ranking.md), then **section D** (window functions), then **section C** (joins).
5. **Your CV:** the first five questions in [05_cv_questions.md](05_cv_questions.md), out loud.
6. **Section E** if you have time.
7. On the day: section F and your introduction out loud, then Output 1 once more. Nothing new in the last hour.

## The patterns behind most of these questions

| They ask for | You use |
|---|---|
| Unique users | `COUNT(DISTINCT msisdn)` |
| Filter on a total or count | `HAVING` |
| Top N per group | `ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ... DESC)` in a subquery, then `WHERE rn <= N` |
| Nth highest | `DENSE_RANK()` |
| % of total | `100.0 * SUM(x) / SUM(SUM(x)) OVER ()` |
| Growth or change | `LAG()` |
| Moving average | `AVG() OVER (... ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)` |
| Several KPIs in one row | `SUM(CASE WHEN ... THEN ... END)` |
| Missing or unmatched | `LEFT JOIN ... WHERE right.key IS NULL` |

## When you get a question

1. Repeat it back, and ask about anything unclear: which date, unique users or rows, how to treat ties and NULLs.
2. Say what one row of each table represents.
3. Build it in steps: join, filter, group, then rank.
4. Check the result by hand on a few rows.

## Your CV

They will have it in front of them. Work through [05_cv_questions.md](05_cv_questions.md) tonight and complete every **[Fill in]**, starting with the first five questions.
