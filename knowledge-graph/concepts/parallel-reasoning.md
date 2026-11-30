---
aliases: ["multi-path reasoning", "parallel reasoning paths"]
tags: [reasoning, efficiency, test-time-compute, inference, training-time-learning]
type: concept
first_seen: cs329a/05
sources:
  - course: cs329a
    lecture: "05"
    timestamps: ["25:02", "32:44", "44:59", "46:05"]
  - course: agentic-ai-summit-2026
    lecture: "105"
    timestamps: ["03:48", "04:20"]
---
# Parallel Reasoning

Generating independent reasoning steps at the same time instead of one long sequential chain, since many steps in a trace (alternative approaches, subtasks, checks) do not depend on each other. It reduces sequential tokens and latency, and the lecture notes it helped accuracy too. Savings depend on the task and are small on short-thinking problems.

## Key Points from Sources

- **cs329a Lecture 05**
- **agentic-ai-summit-2026 Lecture 105**

## Related Concepts

- [[SPRINT]] (related to) — SPRINT trains this behavior
- [[Test-Time Compute]] (related to) — Reduces wall-clock cost of long thinking
- [[Coordinated Reasoning]] (component of) — coordination is the final step that collapses parallel paths into one answer
