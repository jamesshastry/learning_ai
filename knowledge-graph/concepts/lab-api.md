---
aliases: ["the Lab", "Lambda Lab API", "lab", "auto-research experiment tracker"]
tags: [experiment-tracking, open-source-tooling, agent-infrastructure, auto-research, agent-tooling, open-source]
type: concept
first_seen: agentic-ai-summit-2026/06
sources:
  - course: agentic-ai-summit-2026
    lecture: "06"
    timestamps: ["01:58", "08:43"]
  - course: agentic-ai-summit-2026
    lecture: "81"
    timestamps: ["15:01", "16:58", "23:17", "27:01"]
---
# Lab API

Open-source software giving an auto-research agent the API equivalents of a human lab's notebook, whiteboard, and resource sign-up sheet, plus a dashboard, per-idea git branches, full game traces, and a Docker sandbox. Used to let Claude Code raise a frozen Gemma model from 0 to 16 Tetris points over 368 experiments.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 06**
- **agentic-ai-summit-2026 Lecture 81**

## Related Concepts

- [[Auto Research]] (enables) — Standardized bookkeeping is what lets an agent run hundreds of experiments consistently.
- [[Per-Idea Git Branch Tracking]] (component of) — Branch-per-idea provenance is how the Lab makes runs reproducible.
- [[Agent Harness]] (extends) — the lab agent is a wrapper around a coding agent like Claude Code or Codex
