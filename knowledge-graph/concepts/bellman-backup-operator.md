---
aliases: ["Bellman Operator", "Bellman Backup"]
tags: [bellman, operator, reinforcement-learning, dynamic-programming]
type: concept
first_seen: cs234/02
sources:
  - course: cs234
    lecture: "02"
    timestamps: ["49:10", "55:55"]
  - course: cs234
    lecture: "03"
    timestamps: ["12:52", "39:26"]
---
# Bellman Backup Operator

The operator BV(s) = max_a [R(s,a) + gamma * sum P(s'|s,a) V(s')] mapping a value function to a new value function over all states. The policy-specific version B^pi drops the max and commits to the policy's action.

## Key Points from Sources

- **cs234 Lecture 02**
- **cs234 Lecture 03**

## Related Concepts

- [[Bellman Optimality Equation]] (related to) — Its fixed point satisfies the optimality equation
- [[Value Iteration]] (component of) — Value iteration applies it repeatedly
- [[Temporal Difference Learning]] (related to) — Sampled version of the backup
