---
aliases: ["LR times WD product"]
tags: [optimization, hyperparameters, weight-decay]
type: concept
first_seen: cs312/07
sources:
  - course: cs312
    lecture: "07"
    timestamps: ["05:33", "07:00", "20:41"]
---
# Learning Rate Weight Decay Product

The product of learning rate and weight decay, whose constant-value diagonal is the low-loss valley in the LR/WD heat map. Hold it fixed when changing either hyperparameter, because the loss penalizes deviations in the log of this product.

## Key Points from Sources

- **cs312 Lecture 07**

## Related Concepts

- [[Log-Quadratic Hyperparameter Penalty]] (enables) — Deviation from the diagonal gives a quadratic loss penalty
- [[Weight Decay]] (uses) — Pairs with learning rate
