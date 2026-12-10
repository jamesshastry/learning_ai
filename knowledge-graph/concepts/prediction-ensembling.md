---
aliases: ["Output Ensembling"]
tags: [averaging, ensembles]
type: concept
first_seen: cs312/10
sources:
  - course: cs312
    lecture: "10"
    timestamps: ["00:31"]
---
# Prediction Ensembling

Averaging the predictions (not the weights) of two trained models. Because the loss is convex in the predictions, the ensemble is always equal to or better than the average of the two losses, so it is always among the best options in the fork grid, at any LR.

## Key Points from Sources

- **cs312 Lecture 10**

## Related Concepts

- [[Weight Averaging]] (contrasts with) — Works even when the endpoints are in different basins
