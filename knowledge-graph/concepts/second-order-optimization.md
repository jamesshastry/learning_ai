---
aliases: []
tags: [second-order, optimization]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: []
---
# Second-Order Optimization

Updating with the Hessian as preconditioner, $\theta_{t+1}=\theta_t - H^{-1}\nabla L$. Convex theory gives $O(1/T^2)$ error vs. $O(1/T)$ for GD, and in the noisy quadratic model optimal preconditioning converges much faster at the cost of possibly higher steady-state risk. Negative eigenvalues motivate Gauss-Newton.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[Gauss-Newton Matrix]] (uses) — Replaces the indefinite Hessian
- [[Noisy Quadratic Model]] (related to) — Preconditioning exponent p
