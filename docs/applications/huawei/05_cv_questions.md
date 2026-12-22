# Questions about your CV

The draft answers use only what is in your CV, portfolio and notes. **[Fill in]** marks things only you know. Fill those in tonight, and change anything that is not exactly true. Say the answers in your own words; do not memorise them.

## Prepare these five first

### 1. Tell me about yourself (about 60 seconds)

> I'm Nafi Ahmed. I have a B.Sc. in Computer Science and Engineering from AUST. Since August 2023 I've worked as a software developer at XORGeek, mostly for Japanese clients. A lot of that work is about data: designing databases, writing SQL, building Python pipelines, and making dashboards that managers use. For example, for a car repair company I built dashboards that show job progress across their service bays. I've also co-authored machine learning papers. The part I enjoy most is turning raw data into something people can act on, so I'm now moving into data analysis full time.

### 2. You are a software developer. Why data analysis?

> In my projects, the most useful part for the client was often the data: which jobs are stuck, what the profit is per item. I want to spend my time on those questions. I already work with SQL, Python and data modelling, and my engineering background means I can also get the data, clean it and automate the report.

### 3. "Software Engineer, Jan 2021 – May 2023": who did you work for?

This is the entry most likely to be questioned. It names no employer, and it overlaps your degree (2018 – 2023).

- Who was the client or employer? **[Fill in]**
- Was it freelance, part-time or full-time? **[Fill in]**
- Name one thing you built. **[Fill in]**

If it was freelance or part-time work, say so plainly:

> That was [freelance / part-time] work alongside my degree. I worked on [project] for [client], mainly on [what you did].

If you cannot back it up, take it off the CV. If they already have it, do not make it sound bigger than it was.

### 4. How well do you know Power BI, Tableau and Excel?

Your CV lists all three, but none of your projects uses them. Be ready to name one real thing you made in each. **[Fill in]**

If your experience is light, this is a safe answer:

> I know the basics of Power BI and Tableau, but most dashboards I built at work were custom web dashboards in Angular. The thinking is the same: choose the right measure, get the query right, and make it easy to read. I'm building up my Power BI skills now.

Know these Excel terms: pivot table, `XLOOKUP` / `VLOOKUP`, `SUMIFS`, conditional formatting, removing duplicates.

### 5. Tell me about a query you optimized

Your CV says this in more than one place, so expect it. Prepare one real case:

- What was slow, and how did you notice? **[Fill in]**
- What did you find? (missing index, `SELECT *`, function on a filtered column, too many rows joined) **[Fill in]**
- What did you change? **[Fill in]**
- How did you know it was faster? **[Fill in]** If you did not measure it, say "it was clearly faster, but I didn't record exact numbers".

## Work at XORGeek

**What did the Izumi dashboards show?**
> They followed each repair job from intake to customer delivery, and combined data from all the service bays. Managers could see completion rates and where jobs were getting stuck.

Likely follow-ups: How was completion rate calculated? How often did the data refresh? Which decision did it change? **[Fill in]**

**Explain the Ginsen pipeline.**
> Admins could design their own forms, so the data had no fixed shape. Python code processed each submission and stored it in DynamoDB, where it could be retrieved and analysed.

Likely follow-ups: How did you check for bad or missing input? **[Fill in]** Why DynamoDB and not MySQL? A fair reason is that each form has different fields, which suits a flexible schema. The cost is that joins and ad-hoc analysis are harder than in SQL.

**When would you choose SQL over NoSQL?**
> SQL when the data has clear relationships and I need joins and reports. NoSQL when the structure varies or I need very fast simple lookups at large scale. For analysis I prefer SQL.

**You handled real-time data. What was hard about it?**
Think about bids arriving at the same moment, or GPS points arriving late or twice. Pick one you actually dealt with. **[Fill in]**

**What was your own part, and what was the team's?**
Have a clear answer for each project. Say "I" for your work and "we" for the team's. **[Fill in]**

## Projects

**MELO: how do you calculate net profit per piece?**
> I convert the purchase price from RMB to BDT, add the extra costs to get the landed cost per piece, and subtract that from the selling price.

Know exactly which costs are included. **[Fill in]** For the CSV sync: it compares the file with the database and updates only the rows that changed.

**KEIAI: describe the database.**
Be ready to draw it: customers, orders, order items, products, and how they link. Explain why order items is its own table (one order has many products). Check this against the real schema. **[Fill in]**

**Pet Auction: what if two people bid at the same time?**
Know how your system handled it. **[Fill in]** The general idea is to accept a bid only if it is higher than the current one, and to do the check and the update in one step.

## Thesis and papers

**Explain your thesis simply.**
> We trained a model to recognise Bengali food in photos and estimate the calories. It finds the food on the plate, then goes from area to volume, to mass, to calories. We used YOLOv7 and YOLOv8 with five classes: biryani, fish, meat, rice and vegetables.

**How accurate was it?**
> The overall mAP at 0.5 was 0.656. Rice was the best at 0.923.

If they say that is low, agree that there is room to improve, and give a reason you believe, such as mixed dishes that look alike or a small dataset. **[Fill in: how many images?]**

**What is mAP?** It combines precision (how many detections were right) and recall (how many real items were found), averaged over all classes. Higher is better, and 1 is perfect.

**The face image paper?**
> A CNN predicts gender, height and weight from a face photo, and we calculate basal metabolic rate from those. The reported accuracy was 98.50% on our own dataset and 88.29% on another one.

Expect: why the drop? A fair answer is that models usually do worse on data unlike what they were trained on. Your authorship is third of four, so know your part. **[Fill in]**

**Only if your submitted CV has the drought paper.** The PDF in `source/` still lists it, with ARIMA, Holt-Winters and Random Forest.
- It forecast a drought index for Dhaka from daily rainfall, 1981 to 2025, and compared ten models. Holt-Winters with LSTM had the lowest error.
- **SPI**: Standardized Precipitation Index, which shows how much wetter or drier than normal a period is.
- **RMSE**: the typical size of the forecast error. Lower is better.
- Your part, as fourth of seven authors: **[Fill in]**. If it was small, say so.

## Skills they may test

| On your CV | Be ready to |
|---|---|
| SQL | Write joins, `GROUP BY` and window functions live. Use [02_questions.md](02_questions.md) |
| PL/SQL | Say it is Oracle's procedural language, and what you did with it. **[Fill in]** |
| Python | Load, filter and group a table. Know what pandas `read_csv`, `groupby` and `merge` do, even though pandas is not on your CV |
| Data cleaning | Explain how you handle missing values, duplicates, wrong types and outliers |
| Microsoft Fabric, Power Automate | Say what you used each one for. **[Fill in]** If you cannot, remove it from the CV |

## Huawei and general questions

**Why Huawei?**
> Telecom has huge amounts of data, and the results affect a real network. I saw this in the SQL practice: finding users with 5G phones who are still on 4G tells you where to improve coverage or run a campaign. I want to do that kind of analysis.

**You have no telecom experience. Is that a problem?**
> I'm new to telecom, but not to data. I've been learning the basics, like RAT, MSISDN, cells and throughput. I've also had to learn new businesses quickly before, from hospital logistics to car repair.

**Your CGPA is 3.208.** Keep it short: "I spent a lot of my time on projects and research, and since then I've had more than three years of real work." Then stop.

**A weakness?** Use a real one with what you are doing about it, for example: "Most of my dashboards were custom-built, so I'm now spending time on Power BI."

**Salary and notice period?** Decide both tonight. **[Fill in]**

## Ask them

- What would I work on in the first three months?
- Which tools does the team use for queries and dashboards?
- Who uses the analysis, and what decisions does it support?

## Three rules

1. If it is on the CV, be able to talk about it for two minutes.
2. If you don't know, say so, then say how you would find out.
3. Never give a number you cannot explain.
