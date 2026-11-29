---
aliases: ["compounding truncation error"]
tags: [numerical-error, chaos, time-stepping, lorenz]
type: concept
first_seen: scientific-computing/110
sources:
  - course: scientific-computing
    lecture: "110"
    timestamps: ["02:02", "02:31", "08:02", "10:42"]
---
# Error Accumulation

The inevitable growth of small per-step errors over a long simulation, present in both classical schemes (RK4 has local error O(Δt⁵), global O(Δt⁴)) and recursive neural time steppers. In chaotic systems such as Lorenz, discrepancies in the initial frame are exponentially expanded and cascaded into the future, invalidating long-horizon predictions.

## Key Points from Sources

- **scientific-computing Lecture 110**

## Related Concepts

- [[Hierarchical Multiscale Time Stepper]] (contrasts with) — the hierarchy exists specifically to suppress this accumulation
