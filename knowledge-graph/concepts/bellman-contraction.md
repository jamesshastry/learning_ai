---
aliases: ["Contraction Operator"]
tags: [theory, proof, reinforcement-learning]
type: concept
first_seen: cs234/02
sources:
  - course: cs234
    lecture: "02"
    timestamps: ["57:45", "59:53", "1:03:31"]
  - course: cs234
    lecture: "04"
    timestamps: ["01:03:46", "01:04:08"]
---
# Bellman Contraction

A contraction operator never increases distance between two inputs; the Bellman backup satisfies ||BV_k - BV_j||_inf <= gamma ||V_k - V_j||_inf for gamma < 1. The proof forces both maxes onto the same action, cancels rewards, and uses the fact that transition probabilities sum to one.

## Key Points from Sources

- **cs234 Lecture 02**
- **cs234 Lecture 04**

## Related Concepts

- [[Fixed Point]] (enables) — Implies a unique fixed point and convergence of value iteration
- [[Bellman Backup Operator]] (uses) — The operator shown to contract
- [[Discount Factor]] (uses) — The contraction rate is gamma
- [[Deadly Triad]] (related to) — Explains why the triad can diverge
