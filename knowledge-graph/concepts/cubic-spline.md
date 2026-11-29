---
aliases: ["spline", "spline fitting", "splines", "cubic splines", "cubic spline", "spline fit"]
tags: [splines, smoothing, cubic-splines, interpolation]
type: concept
first_seen: scientific-computing/18
sources:
  - course: scientific-computing
    lecture: "18"
    timestamps: ["01:49", "02:07"]
  - course: scientific-computing
    lecture: "20"
    timestamps: ["08:05", "08:15", "09:15"]
  - course: scientific-computing
    lecture: "21"
    timestamps: ["08:37", "08:47"]
---
# Cubic Spline

A smoothing interpolation method that fits a separate cubic function with four unknown coefficients in each interval between consecutive data points, enforcing continuity of the function and its first two derivatives.

## Key Points from Sources

- **scientific-computing Lecture 18**
- **scientific-computing Lecture 20**
- **scientific-computing Lecture 21**

## Related Concepts

- [[Finite Difference Approximation]] (contrasts with) — Provides a smoother, finer function to differentiate instead of raw finite differences.
- [[Smoothing Spline]] (prerequisite for) — Smoothing splines relax the spline's pass-through constraint.
- [[Spline Continuity Constraints]] (composes) — Continuity and endpoint conditions determine the spline coefficients.
- [[Polynomial Interpolation]] (contrasts with) — Avoids the polynomial wiggle that a single high-degree polynomial suffers.
- [[Interpolation]] (related to) — Equivalent to interp1d with the cubic option.
- [[Polynomial Wiggle]] (contrasts with) — A spline avoids the edge wiggle seen in high-degree polynomial fits.
