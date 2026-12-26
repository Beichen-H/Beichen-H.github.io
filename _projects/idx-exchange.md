---
layout: case-study
title: IDX Exchange · Real Estate Analytics
description: In Los Angeles County, the median sale price rose just 0.6% while the median time on market rose 12.5%. I built Python pipelines and Tableau dashboards to track both trends.
context: Data Analyst Intern · Python and Tableau
period: Summer 2026
category: work
importance: 0.5
github: https://github.com/Beichen-H/IDX-Exchange-DA-Intern-Summer-2026
---

## What changed for sellers?

A seller looking only at prices might have missed the slowdown. I compared two consecutive 12-month periods in Los Angeles County. The median home sold for $5,000 more in the second period, but the median time on market increased by two days. The county also recorded 714 fewer closed sales.

| County metric         | Jul 2024 – Jun 2025 | Jul 2025 – Jun 2026 |
| :-------------------- | ------------------: | ------------------: |
| Median sale price     |            $860,000 |            $865,000 |
| Median days on market |                  16 |                  18 |
| Closed sales          |              37,000 |              36,286 |

## Counting listings and sales separately

A home can appear twice in a market activity chart, once when it goes on the market and again when it sells. Counting both events as completed sales would inflate transaction volume.

At IDX Exchange, I built Python pipelines to process 30 months of California Regional Multiple Listing Service (CRMLS) data. I merged monthly updates, removed duplicate records, checked that listing dates preceded or matched closing dates and flagged unusual prices.

I used **1,062,971 listing and sale events** to track market activity and a separate set of **447,663 closed sales** to compare agents and offices. Across two Tableau workbooks, I built 13 dashboards with filters for city, county, ZIP code and property type.

## How well could we predict the closing price?

In a separate modeling study, I used only information available at listing time. I trained a median-price baseline, ridge regression and a gradient boosting model on 50,000 records. I used the next 58,800 sales to select the model with the lowest mean absolute error, then evaluated it on 74,025 later sales.

Gradient boosting performed best on the validation set. On the final test set, the median absolute percentage error was **2.94%**, yet the mean absolute error was **$120,459**. Large errors on expensive properties made the dollar figure much higher than the typical percentage error might suggest. I reported both measures so readers could see that limitation.

The public GitHub repository includes the data pipelines, tests and Tableau preparation scripts. The underlying MLS records are confidential.
