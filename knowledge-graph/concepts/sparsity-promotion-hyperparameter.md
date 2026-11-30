---
aliases: ["sparsity parameter", "regularization parameter", "sparsity-promotion parameter", "Regularization Hyperparameter"]
tags: [lasso, hyperparameter, hyperparameter-tuning, sparse-matrix]
type: concept
first_seen: scientific-computing/22
sources:
  - course: scientific-computing
    lecture: "22"
    timestamps: ["07:35"]
  - course: scientific-computing
    lecture: "82"
    timestamps: ["08:53", "09:02"]
---
# Sparsity-Promotion Hyperparameter

A single tunable hyperparameter controlling how strongly information is pushed into the sparse matrix; it must be swept and inspected to achieve a clean low-rank versus sparse separation.

## Key Points from Sources

- **scientific-computing Lecture 22**
- **scientific-computing Lecture 82**

## Related Concepts

- [[LASSO]] (part of) — It is the control knob exposed by the LASSO method.
- [[Robust PCA]] (part of) — Tuning it is required to get robust PCA to separate cleanly.
