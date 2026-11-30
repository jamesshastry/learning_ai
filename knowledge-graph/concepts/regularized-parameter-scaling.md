---
aliases: []
tags: [scaling-laws, regularization, data-efficiency]
type: concept
first_seen: cs312/16
sources:
  - course: cs312
    lecture: "16"
    timestamps: []
---
# Regularized Parameter Scaling

With learning rate, epoch count and weight decay tuned jointly per size, loss follows L = 0.05/N^1.02 + 3.43 for N from 150M to 1.4B at 200M tokens. The exponent of about 1 is predicted by data-constrained scaling theory (Bahri 2021), versus 0.34 for Chinchilla. The asymptote estimates the best loss at infinite parameters.

## Key Points from Sources

- **cs312 Lecture 16**

## Related Concepts

- [[Scaling Laws]] (example of) — Power law with an irreducible-loss offset
- [[Model Ensembling]] (contrasts with) — Ensembling reaches a lower asymptote
- [[Weight Decay]] (uses) — Relies on much stronger weight decay
