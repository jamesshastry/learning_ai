---
aliases: ["finite differences", "numerical discretization", "finite difference formula", "numerical differentiation", "finite difference formulas", "slope formula", "central difference", "rise over run", "discretization", "finite difference method", "finite difference discretization"]
tags: [numerical-methods, discretization, finite-differences, numerical-differentiation, differentiation, finite-difference, boundary-conditions, pde]
type: concept
first_seen: scientific-computing/101
sources:
  - course: scientific-computing
    lecture: "101"
    timestamps: ["03:15", "04:27", "04:52"]
  - course: scientific-computing
    lecture: "15"
    timestamps: ["05:19", "11:53"]
  - course: scientific-computing
    lecture: "17"
    timestamps: ["00:26", "02:29"]
  - course: scientific-computing
    lecture: "18"
    timestamps: ["00:38", "01:31"]
  - course: scientific-computing
    lecture: "40"
    timestamps: ["02:08", "03:36", "03:59"]
  - course: scientific-computing
    lecture: "42"
    timestamps: ["05:23", "06:57"]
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
# Finite-Difference Differentiation

Replacing a continuous field u(x,t) by n discrete spatial values u(x_k,t) and approximating derivatives from neighboring points, e.g. first derivative (u_{k+1} - u_{k-1})/(2*dx) and second derivative (u_{k+1} + u_{k-1} - 2*u_k)/dx^2.

## Key Points from Sources

- **scientific-computing Lecture 101**
- **scientific-computing Lecture 15**
- **scientific-computing Lecture 17**
- **scientific-computing Lecture 18**
- **scientific-computing Lecture 40**
- **scientific-computing Lecture 42**
- **scientific-computing Lecture 45**
- **scientific-computing Lecture 55**
- **scientific-computing Lecture 58**
- **scientific-computing Lecture 75**

## Related Concepts

- [[Modal Expansion]] (contrasts with) — local neighbor-based error structure versus globally supported spectral modes
- [[Central Difference]] (composes) — Central difference is a symmetric finite difference using neighbors on both sides.
- [[Forward and Backward Difference]] (composes) — One-sided finite differences used at boundary points.
- [[Center-Difference Formula]] (composes) — Center differences handle the interior points of the domain.
- [[Numerical Differentiation of Noisy Data]] (example of) — The naive method that gives terrible results on real data.
- [[Cubic Spline]] (contrasts with) — Splines fit a finer-resolution function to control the error instead.
- [[Taylor Series Expansion]] (prerequisite for) — The slope formulas are derived by adding or subtracting Taylor expansions.
- [[Discretization]] (composes) — Replacing derivatives with finite differences discretizes the equation.
- [[Differentiation Matrix]] (prerequisite for) — Discretizing these formulas across a grid produces the differentiation matrix.
- [[Ax = b at Scale]] (prerequisite for) — Discretization is what generates the large Ax = b system.
- [[System Size Scaling]] (related to) — The grid resolution determines the size of the resulting matrix.
- [[Spectral Methods]] (contrasts with) — Local discretization versus global basis expansion.
- [[Spectral Method]] (contrasts with) — Preferred when boundary conditions are not amenable to spectral methods.
- [[CFL Condition]] (related to) — Exhibits numerical stiffness through the CFL condition.
- [[Laplacian]] (related to) — Used to discretize the two x- and y-derivatives of the Laplacian.
- [[Heat Equation]] (prerequisite for) — Discretization converts the heat equation PDE into a solvable ODE system.
