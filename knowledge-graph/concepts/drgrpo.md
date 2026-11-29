---
aliases: ["Dr. GRPO", "GRPO Done Right", "Directly Regularized GRPO"]
tags: [reinforcement-learning, reasoning, optimization, agents]
type: concept
first_seen: cme295/04
sources:
  - course: cme295
    lecture: "04"
    timestamps: ["01:23:02", "01:23:22"]
  - course: cmu-agents-f26
    lecture: "09"
    timestamps: ["01:12:00"]
---
# DrGRPO

"GRPO done right": a variant that drops GRPO's per-response 1/|o_i| length normalization, so negative-advantage long responses are no longer under-penalized. The lecture also notes that removing the per-prompt std division avoids a difficulty-dependent bias.

## Key Points from Sources

- **cme295 Lecture 04**
- **cmu-agents-f26 Lecture 09**

## Related Concepts

- [[Group Relative Policy Optimization]] (related to) — Removes GRPO's normalization terms
