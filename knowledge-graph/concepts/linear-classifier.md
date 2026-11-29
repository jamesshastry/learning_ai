---
aliases: ["Linear Model", "Affine Classifier"]
tags: [supervised-learning, classification]
type: concept
first_seen: cs4756/04
sources:
  - course: cs4756
    lecture: "04"
    timestamps: []
---
# Linear Classifier

A parametric model f(x, W) = Wx + b that maps an input vector x to class scores via a weight matrix W and bias b. Each row of W acts as a template for one class. For a 32x32x3 image (3072-dim), W in R^{10x3072} produces 10 class scores. Cannot separate non-linearly separable data without a feature transform.

## Key Points from Sources

- **cs4756 Lecture 04**

## Related Concepts

- [[Binary Cross-Entropy]] (related to) — Cross-entropy loss is used to train linear classifiers for classification
- [[Neural Network]] (contrasts with) — Neural networks extend linear classifiers by stacking non-linear transformations
