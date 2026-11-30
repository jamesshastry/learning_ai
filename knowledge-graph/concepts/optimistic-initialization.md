---
aliases: ["optimistic initial values"]
tags: [exploration, bandits]
type: concept
first_seen: cs234/12
sources:
  - course: cs234
    lecture: "12"
    timestamps: ["24:38", "25:18", "26:44"]
---
# Optimistic Initialization

Initialize $\hat Q(a)$ to a high value with $N(a)>0$ and update by incremental Monte Carlo averaging. It encourages early systematic exploration, but if the value is too low the agent can lock onto a suboptimal arm (linear regret), and if too high it makes bad decisions for a long time. It is hard to set with function approximation such as deep Q networks.

## Key Points from Sources

- **cs234 Lecture 12**

## Related Concepts

- [[Optimism Under Uncertainty]] (example of) — Simpler alternative to explicit confidence bounds
- [[Probably Approximately Correct RL]] (related to) — Some PAC algorithms just initialize values high
