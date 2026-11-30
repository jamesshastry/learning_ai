---
aliases: ["finite differences", "numerical discretization", "numerical differentiation", "finite difference formulas", "slope formula", "finite difference", "rise over run", "finite difference approximation", "discretization", "finite difference method", "finite difference discretization", "Finite-Difference Differentiation", "Finite Difference Schemes", "Derivative Estimate", "Finite Difference Differentiation", "Finite-Difference Discretization"]
tags: [numerical-methods, discretization, finite-differences, numerical-differentiation, derivative, differentiation, finite-difference, boundary-conditions, pde]
type: concept
first_seen: scientific-computing/101
sources:
  - course: scientific-computing
    lecture: "101"
    timestamps: ["03:15", "04:27", "04:52"]
  - course: scientific-computing
    lecture: "17"
    timestamps: ["00:26", "02:29"]
  - course: scientific-computing
    lecture: "18"
    timestamps: ["00:38", "01:31"]
  - course: scientific-computing
    lecture: "34"
    timestamps: ["04:41", "05:05", "05:22"]
  - course: scientific-computing
    lecture: "42"
    timestamps: ["05:23", "06:57"]
  - course: scientific-computing
    lecture: "44"
    timestamps: ["09:22", "09:44"]
  - course: scientific-computing
    lecture: "45"
    timestamps: ["01:22", "01:34"]
  - course: scientific-computing
    lecture: "55"
    timestamps: ["00:24", "11:14"]
  - course: scientific-computing
    lecture: "58"
    timestamps: ["13:18", "15:41"]
  - course: scientific-computing
    lecture: "75"
    timestamps: ["02:11", "02:38"]
---
# Finite Difference Method

A numerical technique that approximates derivatives at a grid point using values at neighboring points; the second-order second derivative uses (point in front minus twice the current point plus point behind) divided by the step size squared.

## Key Points from Sources

- **scientific-computing Lecture 101**
- **scientific-computing Lecture 17**
- **scientific-computing Lecture 18**
- **scientific-computing Lecture 34**
- **scientific-computing Lecture 42**
- **scientific-computing Lecture 44**
- **scientific-computing Lecture 45**
- **scientific-computing Lecture 55**
- **scientific-computing Lecture 58**
- **scientific-computing Lecture 75**

## Related Concepts

- [[Modal Expansion]] (contrasts with) — local neighbor-based error structure versus globally supported spectral modes
- [[Center Difference Discretization]] (composes) — Center differences handle the interior points of the domain.
- [[Forward and Backward Difference]] (composes) — Forward/backward formulas are required to handle the endpoints.
- [[Numerical Differentiation of Noisy Data]] (example of) — The naive method that gives terrible results on real data.
- [[Cubic Spline]] (contrasts with) — Splines fit a finer-resolution function to control the error instead.
- [[Euler Method]] (prerequisite for) — The Euler formula replaces the derivative in dy/dt = f with this slope estimate.
- [[Time Stepping Stencil]] (part of) — Every time-stepping scheme is built on how it approximates the derivative.
- [[Chebyshev Differentiation Matrix]] (prerequisite for) — Discretizing these formulas across a grid produces the differentiation matrix.
- [[Collocation Grid]] (related to) — Neighboring grid points supply the values used in the difference formula.
- [[Discretized Laplacian]] (prerequisite for) — Applying finite differences in x and y builds the discretized Laplacian.
- [[Ax = b at Scale]] (prerequisite for) — Discretization is what generates the large Ax = b system.
- [[Computational Cost Scaling]] (related to) — The grid resolution determines the size of the resulting matrix.
- [[Spectral Method]] (contrasts with) — Local discretization versus global basis expansion.
- [[CFL Condition]] (related to) — Exhibits numerical stiffness through the CFL condition.
- [[Laplacian Operator]] (related to) — Used to discretize the two x- and y-derivatives of the Laplacian.
- [[Heat Equation]] (prerequisite for) — Discretization converts the heat equation PDE into a solvable ODE system.
