---
layout: case-study
title: Stress Testing Annuity Reserves
description: Low rates and longer lifetimes put the most pressure on both annuities I modeled. The deferred example was especially sensitive.
context: iRisk Lab · Insurance analytics
period: Fall 2026
category: featured
importance: 2
github: https://github.com/Beichen-H/irisk-annuity-stress-tests/blob/main/annuity_stress_tests.ipynb
resource_label: Notebook on GitHub
---

## The timing of payments

I worked with Prof. Frank Quan at UIUC’s iRisk Lab on a research project in collaboration with the Illinois Department of Insurance. I built a simplified model based on the VM-22 framework to compare two promises. One annuity starts paying in year one. The other starts after ten years and pays more to people who survive to that point.

I held the economic paths fixed across both products so I could examine how payment timing changed the results. I checked my vectorized NumPy implementation against a loop that calculated one path at a time.

## Comparing the upper tail

For each of nine stress cases, I projected **5,000 synthetic paths over 55 years**. I summarized the most demanding paths with CTE70, the mean of the highest 30% of modeled reserves.

| Income annuity   | Baseline | Low rates and longer lifetimes |
| :--------------- | -------: | -----------------------------: |
| Immediate (SPIA) |  $101.5M |                        $129.3M |
| Deferred (DIA)   |  $114.9M |                        $181.7M |

Low rates reduced what the assets earned while longer lifetimes extended the stream of payments. In the deferred example, more people also survived to receive the larger payments. I separately tested equity allocations of 0%, 5% and 15%.

## Interpreting the estimates

The two examples used different payment illustrations, simplified asset returns and a population life table. Their dollar results describe sensitivity under those assumptions. They do not represent an insurer’s actual reserves.

I also assembled a 14-series archive of historical U.S. market data. I used it to compare modeled stresses with observed changes in rates, credit spreads and equity drawdowns.
