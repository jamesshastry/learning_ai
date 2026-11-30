---
aliases: ["least square fit", "least-squares regression", "line fit", "least squares line fit", "least squares regression", "Y = Theta c", "curve fit", "least square error", "curve fitting", "Least-Squares Fit", "Regression Ax = b", "Least Squares Curve Fitting"]
tags: [least-squares, regression, curve-fitting, data-fitting, linear-algebra, optimization]
type: concept
first_seen: scientific-computing/19
sources:
  - course: scientific-computing
    lecture: "19"
    timestamps: ["00:49", "07:54"]
  - course: scientific-computing
    lecture: "20"
    timestamps: ["00:13", "10:33"]
  - course: scientific-computing
    lecture: "21"
    timestamps: ["00:14", "02:38"]
  - course: scientific-computing
    lecture: "22"
    timestamps: ["02:20", "02:34"]
  - course: scientific-computing
    lecture: "24"
    timestamps: ["12:06", "12:36"]
  - course: scientific-computing
    lecture: "27"
    timestamps: ["05:49", "06:57"]
---
# Least-Squares Fitting

A model-fitting objective that minimizes the sum of squared errors between a model such as a·cos(bx)+c and the data, used here as the quantity a genetic algorithm minimizes.

## Key Points from Sources

- **scientific-computing Lecture 19**
- **scientific-computing Lecture 20**
- **scientific-computing Lecture 21**
- **scientific-computing Lecture 22**
- **scientific-computing Lecture 24**
- **scientific-computing Lecture 27**

## Related Concepts

- [[Root-Mean-Square Error]] (related to) — Least-squares minimizes the squared (L2) error between prediction and data.
- [[Polynomial Interpolation]] (example of) — Polynomial least-squares reduces to a direct linear system solve.
- [[Polynomial Interpolation]] (contrasts with) — Only approximates the trend rather than interpolating through every point.
- [[Nonlinear Fitting]] (related to) — Nonlinear fits also minimize least-squares error via optimization.
- [[Candidate Function Library]] (related to) — Theta, the candidate library, is the matrix A in the system.
- [[L1 Norm Minimization]] (related to) — Solved while minimizing the L1 norm of c to promote sparsity.
- [[Loss Function]] (example of) — The least-square error is the objective function being minimized.
- [[Fitness Score]] (related to) — The least-square error serves as the fitness score for each guess.
