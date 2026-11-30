---
aliases: ["value-augmented planning", "planning with value function at horizon"]
tags: [planning, value-function]
type: concept
first_seen: cs224r/11
sources:
  - course: cs224r
    lecture: "11"
    timestamps: ["1:04:25", "1:04:44"]
---
# Planning with a Terminal Value Function

Extend planning to long horizons by optimizing the sum of the next H predicted rewards plus an estimated value of the state reached after H actions. This combines model-based planning with value-based RL but requires learning both a model and a value function. It is mainly worthwhile with a good model, as in games.

## Key Points from Sources

- **cs224r Lecture 11**

## Related Concepts

- [[Model-Based Planning]] (related to) — Extends the finite-horizon objective
- [[Value Function]] (uses) — Bootstraps beyond the planning horizon
