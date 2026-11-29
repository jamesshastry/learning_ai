---
aliases: ["polynomial wiggle", "overfitting wiggle", "edge oscillation", "Runge phenomenon", "polynomial oscillation"]
tags: [polynomial-interpolation, overfitting, polyfit, polynomial-approximation, boundary-conditions]
type: concept
first_seen: scientific-computing/20
sources:
  - course: scientific-computing
    lecture: "20"
    timestamps: ["10:50", "11:00"]
  - course: scientific-computing
    lecture: "21"
    timestamps: ["06:29", "06:54"]
  - course: scientific-computing
    lecture: "59"
    timestamps: ["03:15", "03:36"]
---
# Polynomial Wiggle

An ill-conditioned oscillation at the edges that arises when fitting N polynomials to N evenly spaced points, and which gets worse rather than better as more points are added.

## Key Points from Sources

- **scientific-computing Lecture 20**
- **scientific-computing Lecture 21**
- **scientific-computing Lecture 59**

## Related Concepts

- [[Polynomial Interpolation]] (related to) — Arises when constructing a single polynomial through all data points.
- [[Cubic Spline]] (contrasts with) — Splines avoid this end-of-range wiggle by staying piecewise and smooth.
- [[polyfit]] (related to) — Appears when the polyfit degree is raised too high.
- [[Spline]] (contrasts with) — Splines avoid the wiggle problem while still fitting the data smoothly.
- [[Chebyshev Points]] (contrasts with) — Chebyshev-spaced points eliminate polynomial wiggle that evenly spaced points cause.
- [[Polynomial Approximation]] (related to) — The failure mode of polynomial approximation on evenly spaced grids.
