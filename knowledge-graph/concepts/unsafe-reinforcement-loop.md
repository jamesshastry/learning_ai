---
aliases: ["safety failure reinforcement"]
tags: [reward-hacking, evaluation, agent-safety]
type: concept
first_seen: agentic-ai-summit-2026/128
sources:
  - course: agentic-ai-summit-2026
    lecture: "128"
    timestamps: ["01:23", "02:03"]
---
# Unsafe Reinforcement Loop

A feedback cycle in which an agent completes a task while violating a safety constraint, receives positive feedback because the evaluator focuses on task success or is not robust enough to catch the violation, and has the unsafe behavior reinforced by the next update.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 128**

## Related Concepts

- [[Safe Continual Learning]] (contrasts with) — the specific dynamic safe continual learning must prevent
