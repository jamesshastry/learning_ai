---
aliases: ["parameter space vs policy space"]
tags: [policy-gradients, optimization]
type: concept
first_seen: cs234/06
sources:
  - course: cs234
    lecture: "06"
    timestamps: ["32:32", "37:26", "39:51"]
---
# Policy Gradient Step Size Problem

Vanilla policy gradient takes steps in parameter space, but distance in parameter space is not distance in policy space. In the logistic example, moving theta from 0 to 4 turns a 50-50 policy nearly deterministic. A large step can collapse performance and make the gradient hard to estimate, while a small step is slow.

## Key Points from Sources

- **cs234 Lecture 06**

## Related Concepts

- [[Policy Gradients]] (contrasts with) — A limitation of vanilla policy gradient
- [[Monotonic Policy Improvement]] (related to) — Overstepping breaks monotonic improvement
- [[PPO]] (prerequisite for) — Motivates controlling policy change directly
