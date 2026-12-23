# Career Switch Plan: Software Developer → Cloud Data Engineer

**Duration:** 12 weeks, from Monday 4 January 2027 to Sunday 28 March 2027
**Time budget:** about 10 hours a week: 1 hour each weekday and a 5-hour weekend block
**Goal:** AWS Certified Data Engineer – Associate, one flagship data project, an updated CV and portfolio, and active applications

**Coming from the IoT test month?** Start on Monday 1 February instead and shift every date by 4 weeks, so you finish on 25 April. Skip the AWS account setup, which you've already done.

---

## Why data engineering

- **You're already halfway there.** On Ginsen you built most of a Python serverless backend on AWS (Lambda, API Gateway, DynamoDB, S3, SES) and its CodeBuild/CloudFront deployments.
- **Your research fits.** You have 3 peer-reviewed ML papers. The drought paper is a full data pipeline: NASA data, cleaning, SPI, models and forecasting.
- **It matches your plans.** It lines up with the MSc in Data Analytics at Hildesheim and with the Power BI, Tableau and Microsoft Fabric already in your skills.
- **You have a clear domain.** Mamorun 99, Medishop, Koyama Shokai, Gram Stain Atlas, DailyDose and the calorie and BMR papers make "developer who understands health data" a believable story.

---

## Before 4 January: setup (about 2 hours)

- [ ] Create a personal AWS account, separate from XORGeek's. Set a **budget alert at $10** before doing anything else.
- [ ] Create a public GitHub repo called drought-data-pipeline.
- [ ] Pick one AWS Certified Data Engineer – Associate (DEA-C01) course: Stephane Maarek's or Frank Kane's on Udemy. Add Tutorials Dojo practice exams. AWS Skill Builder also has free exam prep.
- [ ] Put a recurring 1-hour slot in your calendar for weekdays, plus one weekend block.

---

## Phase 1, weeks 1–4: foundations

| Week | Weekdays (5 × 1h) | Weekend (5h) | Done when |
|---|---|---|---|
| 1 (4 Jan) | SQL: joins, GROUP BY, CTEs | AWS course: S3, IAM, Glue basics | 15 SQL problems solved (LeetCode SQL 50 or DataLemur) |
| 2 (11 Jan) | SQL: window functions (ROW_NUMBER, LAG, running totals) | AWS course: Athena, Lambda, Kinesis | 30 problems solved, and the XORGeek conversation held |
| 3 (18 Jan) | Data modelling: star schema, fact and dimension tables, partitioning | AWS course: Redshift, DynamoDB, Parquet and other formats | You can draw a star schema for Medishop's orders on paper |
| 4 (25 Jan) | Python for data: pandas, reading APIs, writing Parquet | AWS course: security, monitoring, orchestration (Step Functions, MWAA) | Course 60% done and first practice exam taken (any score) |

**The XORGeek conversation (week 2):** tell your lead you want more backend and data work, and point to Ginsen as proof. Ask whether any upcoming project needs Lambda, DynamoDB or reporting work. A paid internal move is the fastest way to switch.

---

## Phase 2, weeks 5–8: build the flagship project

Rebuild your drought research as a working cloud pipeline. You already understand the data, so you can spend your time on the engineering.

```
NASA POWER API → Lambda (daily schedule) → S3 raw/ (JSON, by date)
   → transform to Parquet → S3 clean/ → Athena tables
   → dbt models (SPI calculation + data tests) → dashboard
Infrastructure: AWS SAM (already known from Ginsen)
```

| Week | Goal | Done when |
|---|---|---|
| 5 (1 Feb) | Ingestion: a Lambda fetches daily data for a few Bangladesh districts and saves it to S3 | Raw files land in S3 on a schedule |
| 6 (8 Feb) | Transform: convert to Parquet, partition by year/month, set up Athena tables | You can query 10+ years of data in Athena |
| 7 (15 Feb) | dbt (do the free "dbt Fundamentals" course first) with dbt-athena: SPI model plus tests (not null, ranges) | dbt build passes with tests |
| 8 (22 Feb) | Airflow, run locally with Docker or the Astro CLI: one backfill DAG. Simple dashboard (Streamlit or QuickSight) | DAG runs end to end, and the dashboard shows the drought index by district |

**Cost warning:** don't use AWS MWAA (managed Airflow). It costs hundreds of dollars a month. Run Airflow locally.

**Bonus:** if you built the ESP32 sensor station, feed its readings into this pipeline as a second data source.

**README checklist (write it as you go; recruiters read it more than the code):**

- [ ] Architecture diagram
- [ ] Why each tool was chosen
- [ ] Monthly running cost (aim for under $2)
- [ ] How to deploy and run it
- [ ] Screenshot of the dashboard

---

## Phase 3, weeks 9–12: certify and apply

| Week | Goal | Done when |
|---|---|---|
| 9 (1 Mar) | Finish the course. Take 2 practice exams and review every wrong answer | Scoring 70%+ |
| 10 (8 Mar) | Study weak topics only. **Book the exam** (about $150, 130 minutes) | Scoring 80%+ on practice exams |
| 11 (15 Mar) | **Take the exam.** Update your CV with the title "Software Engineer (Cloud & Data)", leading with Ginsen and the pipeline | Exam passed and new CV ready |
| 12 (22 Mar) | Add the pipeline as the top project on your portfolio. Update your LinkedIn headline and Featured section, and write one LinkedIn post about the pipeline | 10 applications sent |

---

## Applying

From week 8 onward, apply to 5 roles a week, even before the certificate arrives.

- **Target titles:** Data Engineer, Cloud Engineer, Backend Engineer (Python/AWS), Analytics Engineer
- **Priority:** health-tech companies first

---

## Rules to keep it on track

- **Falling behind?** Cut the dashboard polish first, then Airflow. Never cut SQL or the exam.
- **Missed a week?** Don't try to catch up. Shift the whole plan by a week.
- **Sunday check-in (10 minutes):** did I hit this week's "Done when"? If not, why not?

## Weekly log

| Week | Hours spent | Done when met? | Note |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |
| 7 | | | |
| 8 | | | |
| 9 | | | |
| 10 | | | |
| 11 | | | |
| 12 | | | |

---

## Decision point after week 12

- **Interviews coming in?** Keep going: learn Spark basics and apply more widely.
- **No responses?** Review your CV against 5 real job ads and adjust your targeting.
- **Moving abroad soon?** Add language study (German for Hildesheim) and research that country's job market and occupation lists.
