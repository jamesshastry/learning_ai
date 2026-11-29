---
aliases: ["multidimensional Kalman filter", "vector form"]
tags: [kalman-filter, vector-form, high-dimensional, pde]
type: concept
first_seen: scientific-computing/112
sources:
  - course: scientific-computing
    lecture: "112"
    timestamps: ["07:27", "09:01", "09:56", "10:39"]
---
# Vector Kalman Filter

Generalization of the scalar filter to high-dimensional state spaces needed for PDEs: prediction plus K (y_{k+1} - H x_hat), with covariance propagated through the Jacobian. Foundation for ensemble Kalman filtering.

## Key Points from Sources

- **scientific-computing Lecture 112**

## Related Concepts

- [[Covariance Propagation]] (component of) — requires the Jacobian-based P update
- [[Kalman Filter]] (component of) — the vector gain sets how much the innovation is trusted
