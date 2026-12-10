---
aliases: []
tags: [second-order, optimization]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: ["28:42", "29:07", "33:13", "33:50"]
---
# Second-Order Optimization

Preconditioning the gradient by the inverse Hessian, $\theta_{t+1}=\theta_t - H^{-1}\nabla L$, which rescales curvature to be even in all directions. In theory the error falls like $1/T^2$ instead of $1/T$. Full Gauss-Newton reached a target loss in about 50 steps vs. hundreds or thousands for Adam-style methods, but each step costs far more, so first-order methods may win per unit of compute.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[Gauss-Newton Matrix]] (related to) — Replaces the indefinite Hessian
- [[Preconditioning]] (part of) — Optimal preconditioning, p = 1 in the noisy quadratic model
- [[Adam Optimizer]] (contrasts with) — Adam is a diagonal preconditioner
