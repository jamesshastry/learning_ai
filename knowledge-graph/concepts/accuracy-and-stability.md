---
aliases: ["stability", "error propagation", "global error", "local error", "cumulative error", "global truncation error", "Local Truncation Error"]
tags: [stability, error-analysis, truncation-error]
type: concept
first_seen: scientific-computing/34
sources:
  - course: scientific-computing
    lecture: "34"
    timestamps: ["05:54", "08:01", "10:05", "11:22"]
  - course: scientific-computing
    lecture: "36"
    timestamps: ["05:19"]
  - course: scientific-computing
    lecture: "36"
    timestamps: ["06:06", "07:55"]
---
# Accuracy and Stability

Accuracy measures how closely a scheme tracks the true solution, distinguishing local error (one delta t step) from global error (accumulated over the rollout), while stability requires that the marching solution not blow up to infinity.

## Key Points from Sources

- **scientific-computing Lecture 34**
- **scientific-computing Lecture 36**
- **scientific-computing Lecture 36**

## Related Concepts

- [[Time Stepping Stencil]] (related to) — Are the primary criteria for evaluating any time-stepping scheme.
- [[Euler Method]] (related to) — Euler is only order delta t squared accurate and frequently unstable.
