---
layout: case-study
title: Integrating Trial and Observational Data for Causal Inference
description: When do trial results carry over to a different population? I compared six estimators in R and tested when their conclusions broke down.
context: UIUC Statistics · Causal inference
period: Fall 2026
category: featured
importance: 1
---

## Two reasons to combine data

A randomized trial can estimate a treatment effect for its participants. But the participants may differ from the people who will receive the treatment. Observational records can help describe that target population. Borrowing outcomes from those records raises a separate question about confounding.

Working with Prof. Ruoqi Yu, I implemented six estimators in R. I ran **1,000 repetitions for each of 10 simulated scenarios**, drawing 400 trial records and 2,000 observational records per repetition. Because the true population effect was known, I could measure bias, root mean squared error (RMSE) and interval coverage directly.

## Where adjustment helped

In one scenario the populations differed and the treatment effect varied across people. Augmented inverse probability weighting (AIPW) combined an outcome model with weights for trial participation.

| Estimator                        | Absolute bias |  RMSE |
| :------------------------------- | ------------: | ----: |
| Unadjusted trial mean difference |         0.491 | 0.532 |
| Transport AIPW                   |         0.010 | 0.268 |

## Where adjustment failed

When I misspecified both the participation and outcome models, AIPW’s absolute bias rose to **1.131**. The unadjusted trial estimate had a smaller absolute bias of 0.762 in that same scenario. Only 6% of the AIPW intervals covered the true effect.

These simulations showed why I would check population overlap and both models before trusting a precise estimate. In a separate comparison, borrowing observational outcomes improved precision in the absence of confounding, but pooling became increasingly biased as confounding grew.
