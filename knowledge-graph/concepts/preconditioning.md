---
aliases: ["preconditioner", "preconditioned gradient descent"]
tags: [optimization, preconditioning, batch-size]
type: concept
first_seen: cs312/05
sources:
  - course: cs312
    lecture: "05"
    timestamps: ["06:19", "45:43", "46:11", "47:19"]
---
# Preconditioning

Multiplying the gradient by a PSD matrix, a change of coordinates that gives per-parameter step sizes and decorrelates parameters in narrow valleys. In the NQM with $P=H^p$, higher $p$ improves the convergence term but raises the steady-state term, so strong preconditioning pays off only at large batch.

## Key Points from Sources

- **cs312 Lecture 05**

## Related Concepts

- [[Adam Optimizer]] (component of) — Adam's second-moment term learns a diagonal preconditioner
- [[Steady-State Risk]] (related to) — Stronger preconditioning amplifies noise
