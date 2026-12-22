---
layout: case-study
title: Optimizing Weekly Staff Schedules
description: Our team compared two ways to schedule 53 staff members. Seven more people could walk between consecutive labs in five minutes, at the cost of eight highly preferred assignments.
context: Team project · Integer programming
period: Fall 2026
category: featured
importance: 3
---

## What makes a schedule workable?

We needed to staff 42 labs and six office-hour sessions every week. A schedule could respect everyone’s availability and still send someone across campus between consecutive labs. Our client wanted more people to teach consecutive sessions within a five-minute walk.

I helped review the model, compare the schedules with the client and verify the final assignments. Our team used Python and PuLP to solve the integer program in stages. At each stage we fixed the best value already achieved before optimizing the next priority.

## Two feasible schedules

We kept the staffing requirements and availability rules fixed. The two schedules differed in which preference we optimized first.

| Outcome                                               | Time preference first | Short walk first |
| :---------------------------------------------------- | --------------------: | ---------------: |
| Staff with consecutive labs within a five-minute walk |                    37 |               44 |
| Highly preferred lab assignments (out of 126)         |                   124 |              116 |

The client preferred the second schedule. We checked the exported assignments directly and found no time conflicts or violations of the six required rules.

## What if availability changes?

In a hypothetical update, one staff member became unavailable for an assigned slot. We added an objective to minimize disruption. The revised schedule kept **153 of 158 assignments** and changed the schedules of just three teaching assistants.
