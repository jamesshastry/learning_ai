---
aliases: ["measurement matrix", "observation operator", "H", "Phi", "Φ", "Sampling Matrix"]
tags: [measurement-model, sampling, observation-operator, measurements]
type: concept
first_seen: scientific-computing/112
sources:
  - course: scientific-computing
    lecture: "112"
    timestamps: ["00:57", "01:05", "09:08", "09:28", "11:01"]
  - course: scientific-computing
    lecture: "76"
    timestamps: ["04:26", "06:01"]
---
# Measurement Model H

The matrix mapping the full state space to what sensors actually see. In the simplest case it is a mask of measurable locations, selecting a small subset of x; it appears throughout the vector Kalman gain so model and measurement variances are compared at sensor locations only.

## Key Points from Sources

- **scientific-computing Lecture 112**
- **scientific-computing Lecture 76**

## Related Concepts

- [[Partial Observability]] (enables) — H is the formal device that encodes only measuring part of the state
- [[Vector Kalman Filter]] (component of) — appears in both the innovation term and the gain expression
- [[Solving Ax = b]] (composes) — Multiplied against the basis to form A and against the signal to form b.
- [[Nyquist Theorem]] (contrasts with) — Samples randomly and sparsely rather than at twice the highest frequency.
