---
aliases: ["derivative-free policy search", "black-box policy optimization"]
tags: [optimization, policy-search]
type: concept
first_seen: cs234/05
sources:
  - course: cs234
    lecture: "05"
    timestamps: ["19:04", "22:51", "23:31"]
---
# Gradient-Free Policy Optimization

Optimizing policy parameters without gradients, using hill climbing, simplex / Nelder-Mead, genetic algorithms, the cross-entropy method or CMA-ES. These work with non-differentiable policy classes and parallelize easily, but are usually less sample-efficient because they ignore temporal structure. They are a good simple baseline.

## Key Points from Sources

- **cs234 Lecture 05**

## Related Concepts

- [[Cross-Entropy Method]] (composes) — One of the gradient-free optimizers listed
- [[Policy Gradients]] (contrasts with) — Gradient-based methods exploit sequential structure for better efficiency
