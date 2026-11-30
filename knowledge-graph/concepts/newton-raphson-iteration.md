---
aliases: ["Newton-Raphson", "Newton's Method", "Newton Iteration", "Newton's method", "Newton method", "Newton-Raphson Method"]
tags: [newton-raphson, root-finding, optimization, calculus]
type: concept
first_seen: scientific-computing/04
sources:
  - course: scientific-computing
    lecture: "04"
    timestamps: ["07:44", "10:22"]
  - course: scientific-computing
    lecture: "14"
    timestamps: ["01:28", "01:59"]
  - course: scientific-computing
    lecture: "24"
    timestamps: ["14:44"]
---
# Newton-Raphson Iteration

A classic iteration scheme for finding roots of a function that starts from a single guess and follows the tangent line at the current point to produce the next guess, via x_{n+1} = x_n - f(x_n) / f'(x_n).

## Key Points from Sources

- **scientific-computing Lecture 04**
- **scientific-computing Lecture 14**
- **scientific-computing Lecture 24**

## Related Concepts

- [[Root Finding]] (example of) — Newton-Raphson is a method for solving f(x) = 0.
- [[Derivative]] (prerequisite for) — The update rule requires the derivative (tangent slope) at each point.
- [[Bisection Method]] (contrasts with) — Newton-Raphson needs only one guess and converges faster, while bisection requires bracketing two points.
- [[Initial Guess]] (related to) — Different starting points fall into different basins converging to different roots.
- [[Multivariate Newton's Method]] (composes) — The multivariate method generalizes Newton-Raphson to systems using the Jacobian.
- [[Gradient Descent]] (related to) — Gradient descent uses the same take-a-step-along-the-derivative approach.
