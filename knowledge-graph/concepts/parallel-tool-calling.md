---
aliases: ["parallel function calling", "parallel tool calls"]
tags: [agents, tools, optimization, coding-agents, latency, tool-use]
type: concept
first_seen: cmu-agents-f26/02
sources:
  - course: cmu-agents-f26
    lecture: "02"
    timestamps: ["45:16"]
  - course: agentic-ai-summit-2026
    lecture: "88"
    timestamps: ["04:52"]
---
# Parallel Tool Calling

Issuing multiple tool calls within a single agent turn to cut end-to-end latency. Because SWE-grep's objective rewarded fast task completion, RL drove it to as many as eight tool calls per turn, versus the one-to-three typical of contemporaneous models; parallel calls per turn rose along with reward across the training run.

## Key Points from Sources

- **cmu-agents-f26 Lecture 02**
- **agentic-ai-summit-2026 Lecture 88**

## Related Concepts

- [[Function Calling]] (related to) — Parallelism reduces turns when calls have no dependency on one another.
- [[Multi-Turn Agentic RL]] (extends) — a behavior that emerges within multi-turn agent rollouts under RL
