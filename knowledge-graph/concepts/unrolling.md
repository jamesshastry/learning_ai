---
aliases: ["autoregressive rollout", "marching forward"]
tags: [unrolling, prediction]
type: concept
first_seen: scientific-computing/43
sources:
  - course: scientific-computing
    lecture: "43"
    timestamps: ["12:22", "13:14", "13:22"]
---
# Unrolling

Generating a future trajectory by feeding a trained stepper's output back as its input repeatedly, so x0 gives x1, x1 gives x2, and so on into the future.

## Key Points from Sources

- **scientific-computing Lecture 43**

## Related Concepts

- [[Neural Network Time-Stepper]] (related to) — Uses the trained one-step map to produce multi-step predictions.
