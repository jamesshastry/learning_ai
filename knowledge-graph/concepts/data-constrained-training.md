---
aliases: ["data-constrained regime", "data-efficient training", "data-efficient regime"]
tags: [generalization, data-efficiency, scaling-laws, scaling]
type: concept
first_seen: cs312/16
sources:
  - course: cs312
    lecture: "16"
    timestamps: []
  - course: cs312
    lecture: "18"
    timestamps: []
---
# Data-Constrained Training

The regime where the dataset is fixed (or grows slowly, about 3% per year for web text) while compute grows about 5x per year. Compute-efficient recipes like Chinchilla assume infinite data so train loss equals test loss. Here the model can over-fit, so the recipe must change to extract more from limited tokens.

## Key Points from Sources

- **cs312 Lecture 16**
- **cs312 Lecture 18**

## Related Concepts

- [[Scaling Laws]] (contrasts with) — Chinchilla-style laws assume infinite data with no repetition
- [[Regularized Parameter Scaling]] (enables) — Gives a clean scaling law in the data-limited regime
- [[Overfitting]] (related to) — Repeating data and growing parameters over-fits unless regularized
