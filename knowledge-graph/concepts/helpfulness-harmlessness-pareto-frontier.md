---
aliases: []
tags: [alignment, evaluation, trade-offs]
type: concept
first_seen: cs329a/04
sources:
  - course: cs329a
    lecture: "04"
    timestamps: ["53:49", "58:26", "59:05"]
---
# Helpfulness-Harmlessness Pareto Frontier

The trade-off between helpfulness and harmlessness, measured as Elo scores from human preferences. Constitutional AI gives roughly equal or slightly lower helpfulness but much higher harmlessness. Constitutional RL with chain of thought gives the best frontier, and the same trade-off applies whenever instructions conflict.

## Key Points from Sources

- **cs329a Lecture 04**

## Related Concepts

- [[Constitutional AI]] (related to) — The method shifts the frontier outward
- [[RLHF]] (contrasts with) — Constitutional SL alone is worse than RLHF on this frontier
