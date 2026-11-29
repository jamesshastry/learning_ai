---
aliases: ["Decoupled Alignment from Policy Optimization"]
tags: [reinforcement-learning, reasoning, algorithm, RL, training]
type: concept
first_seen: cme295/04
sources:
  - course: cme295
    lecture: "04"
    timestamps: ["01:22:49", "01:23:42"]
  - course: cs294-agentic-f25
    lecture: "03"
    timestamps: ["01:02:31"]
---
# DAPO

A GRPO follow-up that gives every token equal contribution by normalizing by the total number of tokens across the group's outputs instead of per-response length, removing the bias toward long wrong answers. It is also associated with decoupled (asymmetric) clipping bounds that leave room for low-probability tokens to grow.

## Key Points from Sources

- **cme295 Lecture 04**
- **cs294-agentic-f25 Lecture 03**

## Related Concepts

- [[Group Relative Policy Optimization]] (related to) — Modifies GRPO's length normalization
- [[DrGRPO]] (related to) — Alternative fix to the same length bias
- [[Group Relative Policy Optimization]] (variant of) — DAPO modifies GRPO's clipping mechanism
