---
aliases: ["stretching matrix", "stretching step"]
tags: [scaling, variance]
type: concept
first_seen: scientific-computing/91
sources:
  - course: scientific-computing
    lecture: "91"
    timestamps: ["03:13"]
---
# Scaling Matrix

A diagonal matrix that undoes the variance along each principal direction by scaling by one over the square root of that direction's variance, restoring the data to a square.

## Key Points from Sources

- **scientific-computing Lecture 91**

## Related Concepts

- [[Principal Directions]] (composes) — Applied along the maximum- and minimum-variance directions.
- [[Kurtosis Rotation]] (prerequisite for) — Scaling is applied before the final kurtosis-based rotation.
