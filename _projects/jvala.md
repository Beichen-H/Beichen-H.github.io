---
layout: case-study
title: Pilot Enrollment and Clinician Review for FLAIR
description: I built enrollment and consent features for Jvala Health and tested the clinician review workflow with six weeks of synthetic patient records.
context: Jvala Health · Software engineering
period: Fall 2026
category: featured
importance: 4
resource_url: https://jvala.tech/
resource_label: Jvala website
---

## Who should be able to see a check-in?

During my software engineering internship through UIUC’s ATLAS program, I worked on FLAIR, a health application that lets patients record check-ins. A clinician’s access depends on the organization running the pilot and the patient’s consent.

I implemented enrollment and consent tracking in React, TypeScript and Supabase. The app records which version of the consent form a participant accepted so it can ask again when the form changes. I also added access checks in application routes, server functions and PostgreSQL.

## Rehearsing a six-week pilot

I created **16 synthetic patient profiles and 672 daily records**. Each profile had 42 days of check-ins. That gave the team a repeatable way to walk through enrollment and check the history a clinician could review.

I added automated checks and documentation for these rehearsals. The synthetic data tested software behavior and did not establish clinical effectiveness.

## Shared AI integration

I also implemented a shared Vertex AI client so application features could use the same regional configuration, authentication and retry behavior.
