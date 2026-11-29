---
aliases: ["spectral BC limitation", "Achilles heel of spectral methods"]
tags: [spectral-methods, boundary-conditions]
type: concept
first_seen: scientific-computing/59
sources:
  - course: scientific-computing
    lecture: "59"
    timestamps: ["00:26", "07:33"]
---
# Spectral Method Boundary Condition Limitation

Spectral methods naturally assume periodicity, so their limited ability to represent general boundary conditions is their central weakness; the goal is to broaden the range of boundary conditions while keeping N log N speed.

## Key Points from Sources

- **scientific-computing Lecture 59**

## Related Concepts

- [[Periodic Extension]] (related to) — One workaround that maps a non-periodic domain to a periodic one.
- [[Chebyshev Spectral Method]] (related to) — Chebyshev enriches the class of boundary conditions spectral methods can handle.
