---
layout: case-study
title: MetaAgent
description: I built a COZE export flow that lets users review changes to an AI agent before updating a draft or publishing it.
context: LoopPower · Full-stack development
period: 2026
importance: 0
category: work
---

## What happens if the agent changes after review?

Imagine reviewing an agent’s settings, then editing its instructions in another tab. The first tab still shows the old preview. Clicking confirm there could send changes you never reviewed.

I connected MetaAgent’s React and TypeScript interface to a COZE gateway through FastAPI. The server compares the proposed settings with the saved draft and returns a field-by-field preview. If the configuration changes before confirmation, the server rejects the stale preview and asks for a fresh review.

## Keeping draft updates and publishing separate

Updating a draft and publishing it each require a separate preview. The server checks who owns the deployment and blocks publication if the draft no longer matches the current agent. I also added persistent deployment records and request reservations to prevent duplicate writes when a user retries an export.

## How I tested it

All **38 targeted client and API tests** passed with a mock COZE client. The tests exercised the export workflow without changing a live workspace. TypeScript checks and the Vite production build also passed.
