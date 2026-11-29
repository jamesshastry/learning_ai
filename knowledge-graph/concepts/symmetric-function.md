---
aliases: ["permutation-invariant function", "order-invariant aggregation"]
tags: [math, permutation-invariance, point-cloud, deep-learning]
type: concept
first_seen: cs4756/17
sources:
  - course: cs4756
    lecture: "17"
    timestamps: []
---
# Symmetric Function

A function f(x_1, x_2, ..., x_n) that produces the same output regardless of the order in which its arguments are presented: f(x_1,...,x_n) = f(x_{pi_1},...,x_{pi_n}) for any permutation pi. For point cloud learning, symmetric functions are essential because a point set has no canonical ordering — any ordering is equally valid. Common symmetric functions used in deep learning include element-wise max-pooling (used in PointNet) and sum/average pooling. PointNet uses max-pool because it is both permutation-invariant and differentiable, and theoretically any continuous symmetric function can be approximated by the composition of a per-element MLP with a symmetric aggregation.

## Key Points from Sources

- **cs4756 Lecture 17**

## Related Concepts

- [[PointNet++]] (prerequisite for) — PointNet's global max-pool is a symmetric function that enables permutation-invariant processing of point clouds.
