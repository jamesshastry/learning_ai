---
aliases: ["approximate spline", "penalized spline"]
tags: [splines, smoothing]
type: concept
first_seen: scientific-computing/18
sources:
  - course: scientific-computing
    lecture: "18"
    timestamps: ["03:13", "03:50"]
---
# Smoothing Spline

A spline-like construction of cubics that stays near the data rather than passing through every point, penalizing the total second derivative to produce the smoothest function that does not overreact to individual noisy points.

## Key Points from Sources

- **scientific-computing Lecture 18**

## Related Concepts

- [[Cubic Spline]] (related to) — Relaxes the spline's requirement to pass through every data point.
- [[Total Variation]] (related to) — Both minimize a derivative term to balance fit against smoothness.
