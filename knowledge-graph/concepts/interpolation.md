---
aliases: ["interpolation and extrapolation", "interp1d", "interpolate"]
tags: [interpolation, interp1d]
type: concept
first_seen: scientific-computing/20
sources:
  - course: scientific-computing
    lecture: "20"
    timestamps: ["01:10", "01:16"]
  - course: scientific-computing
    lecture: "21"
    timestamps: ["07:07", "07:38"]
---
# Interpolation

A technique that draws values directly between data points rather than fitting a model; interp1d supports linear (connect the dots), nearest (stair-step), and cubic interpolation.

## Key Points from Sources

- **scientific-computing Lecture 20**
- **scientific-computing Lecture 21**

## Related Concepts

- [[Polynomial Interpolation]] (related to) — Polynomial fits and splines are built to provide interpolation values.
- [[Cubic Spline]] (related to) — Splines produce smooth interpolated values between data points.
- [[Spline]] (related to) — interp1d with kind cubic is equivalent to a spline.
- [[Least-Squares Fitting]] (contrasts with) — Interpolation passes between data points instead of fitting a model.
