---
aliases: []
tags: [hyperparameters, rule-of-thumb, prediction]
type: concept
first_seen: cs312/07
sources:
  - course: cs312
    lecture: "07"
    timestamps: ["07:08", "07:22", "19:46"]
---
# Log-Quadratic Hyperparameter Penalty

An empirical rule that loss rises quadratically with the log of how far the LR x WD product is from its optimum, with a coefficient of about 0.007-0.01 per squared doubling. It predicted a loss gap of about 0.03 in Q2b and about 0.08 for a 8x off product in Q7b.

## Key Points from Sources

- **cs312 Lecture 07**

## Related Concepts

- [[Learning Rate Weight Decay Product]] (uses) — Applies to the product's log-ratio from optimum
