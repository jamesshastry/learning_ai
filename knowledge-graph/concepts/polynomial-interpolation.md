---
aliases: ["line fit", "quadratic fit", "np.polyfit", "polynomial fitting", "polynomial fit", "polyfit command", "linear fit", "polyfit", "polynomial interpolation", "Polynomial Approximation"]
tags: [polynomial-fit, linear-system, polynomial-interpolation, curve-fitting, polyfit, data-fitting, regression, polynomial-approximation, spectral-methods]
type: concept
first_seen: scientific-computing/19
sources:
  - course: scientific-computing
    lecture: "19"
    timestamps: ["09:30", "10:34"]
  - course: scientific-computing
    lecture: "20"
    timestamps: ["01:53", "02:21"]
  - course: scientific-computing
    lecture: "21"
    timestamps: ["01:04", "02:53"]
  - course: scientific-computing
    lecture: "30"
    timestamps: ["03:40"]
  - course: scientific-computing
    lecture: "59"
    timestamps: ["02:53", "03:09"]
---
# Polynomial Interpolation

A Python command that takes data X and Y and a specified polynomial degree and returns the polynomial coefficients (e.g., A and B for a line) of the best least-squares fit, not a ready-made curve.

## Key Points from Sources

- **scientific-computing Lecture 19**
- **scientific-computing Lecture 20**
- **scientific-computing Lecture 21**
- **scientific-computing Lecture 30**
- **scientific-computing Lecture 59**

## Related Concepts

- [[Least-Squares Fitting]] (example of) — The polynomial case of least-squares fitting.
- [[Nonlinear System of Equations]] (contrasts with) — Polynomials give linear systems while complex forms give nonlinear ones.
- [[Least-Squares Fitting]] (contrasts with) — Passes exactly through every point instead of only approximating the trend.
- [[Lagrange Polynomial Coefficients]] (composes) — Lagrange polynomials are an efficient way to construct the interpolating polynomial.
- [[Polynomial Wiggle]] (related to) — High-degree polynomial fits develop wiggle at the ends of the data.
- [[polyval]] (composes) — Its returned coefficients are passed to polyval to produce the curve.
- [[Neural Network as Curve Fitting]] (contrasts with) — The opposite extreme from a highly-parameterized neural network.
- [[Chebyshev Spectral Method]] (composes) — Chebyshev polynomial approximation underlies the Chebyshev spectral method.
