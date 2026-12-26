---
layout: case-study
title: Loopower & MetaAgent
description: I built Loopower to give Codex agents distinct roles and independent review. For MetaAgent, I developed the workflow for previewing and publishing agents to COZE.
context: AI systems · Full-stack development
period: 2026
importance: 0
category: work
github: https://github.com/Beichen-H/Loopower
resource_label: Loopower on GitHub
---

## Loopower · Who gets to approve the work?

Suppose you ask Codex to add a CSV export while keeping the API unchanged. Getting a file to download is only part of the task. Someone also needs to check that existing clients still work and that the export contains only the intended data.

I built **Loopower**, an open-source skill library for Codex, to make those responsibilities explicit. Before work begins, it proposes a division of labor, the tools each role can use and the conditions for stopping. Once the user approves the plan, Loopower saves it in a local `.codex-loop/` directory so the team can inspect it alongside the code.

The [example workflow on GitHub](https://github.com/Beichen-H/Loopower/tree/main/skills/prompt-to-loop-engineering/examples/codex-loop) assigns four roles. A requirements analyst defines what counts as success, a feature engineer changes the code, a test verifier checks the behavior and a security auditor reviews the result. The reviewers have read-only access. The engineer can propose a fix, but cannot sign off on it.

## How the loop knows when to stop

The example allows **three iterations and 15 minutes**. It also tracks whether the work is moving forward. If a retry leaves the same checks failing with no material change, the validator flags the stall. The host needs to run that check between steps to stop the loop in time.

Loopower records who took each task, what they handed off and the evidence behind their conclusion. In the CSV example, a reviewer can trace the requirement to preserve the API back to a specific compatibility test.

## MetaAgent · What exactly did the user approve?

MetaAgent lets users configure an AI agent and export it to COZE. I connected the React and TypeScript interface to a FastAPI gateway and stored deployment records in Supabase. The tricky part was making sure that a user’s confirmation still applied when the request reached COZE.

**A change in another tab.** The server compares the proposed settings with the saved draft and sends back a field-by-field preview. If someone edits the configuration after that preview, the server rejects the old confirmation. Publishing requires a separate review and a draft that matches the current configuration.

**A retry after a timeout.** The gateway records a creation request before contacting COZE. If two copies arrive together, only one creates the agent. A later retry returns the existing deployment record. The gateway also checks that the target belongs to the current agent and workspace.

## Testing the export flow

All **38 targeted client and API tests** passed using a mock COZE client, including stale confirmations, duplicate requests and workspace mismatches. TypeScript checks and the Vite production build also passed. These tests left live COZE workspaces untouched.

The [public repository](https://github.com/Beichen-H/Loopower) contains Loopower. The MetaAgent team maintains its application code separately.
