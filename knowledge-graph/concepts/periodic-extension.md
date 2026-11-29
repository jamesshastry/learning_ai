---
aliases: ["periodic extension method"]
tags: [boundary-conditions, spectral-methods]
type: concept
first_seen: scientific-computing/59
sources:
  - course: scientific-computing
    lecture: "59"
    timestamps: ["01:50", "02:14"]
---
# Periodic Extension

A technique that takes a non-periodic domain, makes it periodic (e.g., three times larger), solves it, and keeps only the interval of interest; even 3 times N log N beats N-squared.

## Key Points from Sources

- **scientific-computing Lecture 59**

## Related Concepts

- [[Gibbs Phenomenon]] (related to) — Fourier-mode periodic extension introduces Gibbs oscillations at discontinuities.
- [[Spectral Method Boundary Condition Limitation]] (related to) — A way to extend spectral methods to non-periodic problems.
