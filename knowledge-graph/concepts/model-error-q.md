---
aliases: ["process noise", "model mismatch", "Q_k"]
tags: [model-error, process-noise, uncertainty]
type: concept
first_seen: scientific-computing/112
sources:
  - course: scientific-computing
    lecture: "112"
    timestamps: ["03:12", "04:15", "08:00"]
---
# Model Error Q

The error injected by the dynamics model itself at each step, distinct from uncertainty in the initial condition; it accumulates as the model is projected forward and enters the covariance recursion additively.

## Key Points from Sources

- **scientific-computing Lecture 112**

## Related Concepts

- [[Error Covariance P]] (composes) — Q is one of the two error sources P tracks
