---
aliases: ["heavy ball"]
tags: [optimization, momentum, batch-size]
type: concept
first_seen: cs312/05
sources:
  - course: cs312
    lecture: "05"
    timestamps: ["08:09", "30:57", "40:49", "42:25"]
  - course: cs312
    lecture: "06"
    timestamps: ["54:36"]
  - course: cs312
    lecture: "07"
    timestamps: ["09:31", "10:09", "10:57"]
---
# Momentum

Update that adds a multiple of the previous step, so gradients that keep pointing the same way accumulate and the effective step size grows. In the NQM it only helps when the batch is large enough that the noise floor is small, or when plain SGD's learning rate is capped by curvature. At small batch it gives no benefit and can be counterproductive.

## Key Points from Sources

- **cs312 Lecture 05**
- **cs312 Lecture 06**
- **cs312 Lecture 07**

## Related Concepts

- [[Overdamped and Underdamped Momentum]] (composes) — Two regimes with different convergence behavior
- [[Steady-State Risk]] (related to) — Larger effective step raises the floor
- [[Adam Optimizer]] (component of) — Adam's first-moment term is momentum
- [[Muon Optimizer]] (component of) — Muon orthogonalizes the momentum buffer
- [[Large-Batch Hyperparameter Scaling]] (related to) — Momentum sensitivity grows with batch size
