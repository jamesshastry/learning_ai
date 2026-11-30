---
aliases: []
tags: [regularization, ensembling, architecture]
type: concept
first_seen: cs312/16
sources:
  - course: cs312
    lecture: "16"
    timestamps: []
  - course: cs312
    lecture: "18"
    timestamps: []
  - course: mit-6s191
    lecture: "01"
    timestamps: ["51:05", "51:20"]
---
# Dropout

A stochastic regularization technique that randomly sets a fraction of neuron activations to zero during each training iteration, forcing the network to learn robust features that don't depend on any single pathway. Activations reset each mini-batch.

## Key Points from Sources

- **cs312 Lecture 16**
- **cs312 Lecture 18**
- **mit-6s191 Lecture 01**

## Related Concepts

- [[Model Ensembling]] (related to) — Cheap approximation to ensembling
- [[Regularization]] (example of) — Stochastic regularizer
- [[Model Ensembling]] (contrasts with) — Same mechanism, a weaker version of ensembling
- [[Regularization Non-Composition]] (example of) — Does not stack with ensembling or stochastic depth
- [[Overfitting]] (addresses) — Dropout prevents overfitting by introducing redundancy in learned representations.
