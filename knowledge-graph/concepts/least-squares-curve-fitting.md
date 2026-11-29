---
aliases: ["least square fit", "least-squares regression", "least squares regression", "Y = Theta c", "curve fit"]
tags: [least-squares, regression, data-fitting, linear-algebra, curve-fitting, optimization]
type: concept
first_seen: scientific-computing/19
sources:
  - course: scientific-computing
    lecture: "19"
    timestamps: ["00:49", "07:54"]
  - course: scientific-computing
    lecture: "21"
    timestamps: ["00:14", "02:38"]
  - course: scientific-computing
    lecture: "22"
    timestamps: ["02:20", "02:34"]
  - course: scientific-computing
    lecture: "24"
    timestamps: ["12:06", "12:36"]
---
# Least Squares Curve Fitting

A curve-fitting method that picks a curve and finds the coefficients that minimize the sum of the squared errors between the fit curve and the actual data points.

## Key Points from Sources

- **scientific-computing Lecture 19**
- **scientific-computing Lecture 21**
- **scientific-computing Lecture 22**
- **scientific-computing Lecture 24**

## Related Concepts

- [[Root-Mean-Square Error]] (related to) — Least-squares minimizes the squared (L2) error between prediction and data.
- [[Polynomial Fit]] (example of) — Polynomial least-squares reduces to a direct linear system solve.
- [[Least-Squares Error]] (related to) — The quantity minimized when producing a least-squares fit.
- [[Nonlinear Fitting]] (related to) — Nonlinear fits also minimize least-squares error via optimization.
- [[Candidate Function Library]] (related to) — Theta, the candidate library, is the matrix A in the system.
- [[L1 Norm Minimization]] (related to) — Solved while minimizing the L1 norm of c to promote sparsity.
- [[Objective Function]] (example of) — The least-square error is the objective function being minimized.
