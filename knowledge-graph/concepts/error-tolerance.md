---
aliases: ["tolerance", "target error", "convergence tolerance"]
tags: [adaptive-time-stepping, accuracy, convergence, numerical-methods]
type: concept
first_seen: scientific-computing/37
sources:
  - course: scientific-computing
    lecture: "37"
    timestamps: ["04:16", "05:32", "05:53"]
  - course: scientific-computing
    lecture: "39"
    timestamps: ["10:59", "13:35"]
---
# Error Tolerance

A user-specified accuracy threshold, typically around 10^-6, that adaptive steppers use to decide whether the difference between solutions at different step sizes is acceptable.

## Key Points from Sources

- **scientific-computing Lecture 37**
- **scientific-computing Lecture 39**

## Related Concepts

- [[Adaptive Time Stepping]] (part of) — The tolerance is the criterion the adaptive stepper compares against.
- [[Shooting Method]] (related to) — Determines when the shooting iteration has found an acceptable solution and can break.
