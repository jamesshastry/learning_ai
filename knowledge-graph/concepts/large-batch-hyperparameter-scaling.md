---
aliases: []
tags: [batch-size, scaling, weight-decay]
type: concept
first_seen: cs312/07
sources:
  - course: cs312
    lecture: "07"
    timestamps: ["17:21", "18:24", "19:20"]
---
# Large-Batch Hyperparameter Scaling

At very large batch (512 here), the optimal peak LR follows a scaling law that bends and cannot be raised indefinitely, as the noisy quadratic model predicts. Optimal weight decay keeps increasing, so scaling WD while preserving the LR/WD structure is the preferred recipe. Keeping small-batch hyperparameters costs about 0.08-0.15 in loss.

## Key Points from Sources

- **cs312 Lecture 07**

## Related Concepts

- [[Weight Decay]] (uses) — The knob that keeps scaling
- [[Log-Quadratic Hyperparameter Penalty]] (uses) — Estimates the cost of unscaled hyperparameters
