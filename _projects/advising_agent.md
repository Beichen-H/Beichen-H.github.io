---
layout: page
title: RAG Academic Advising Agent
description: A retrieval-based assistant for UIUC students with questions about prerequisites, credit restrictions and degree requirements.
img: assets/img/rag_icons.jpg
importance: 1
category: work
github: https://github.com/Beichen-H/Advising-Agent
---

As an AI Research Intern with UIUC’s ATLAS AI Exploration Team in spring 2026, I built a Streamlit prototype that retrieved relevant handbook passages before generating an answer.

{% include figure.liquid loading="eager" path="assets/img/rag_dashboard.jpg" title="Academic advising prototype" class="img-fluid rounded" %}

## From a course code to a handbook passage

The prototype indexed 11 Statistics and Sociology resources in Chroma using LangChain and OpenAI embeddings. I split each document into 500-character passages with a 100-character overlap and kept the course codes as metadata. For each question, the assistant retrieved eight passages to use as context.

## Checking the answers

I automated a set of 15 reference questions covering prerequisites, registration restrictions and degree requirements. Saving each answer let the team review how changes to retrieval affected the responses.

[View the project on GitHub](https://github.com/Beichen-H/Advising-Agent)
