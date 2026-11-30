---
aliases: ["linear classification", "Linear Model", "Affine Classifier"]
tags: [machine-learning, classification, supervised-learning]
type: concept
first_seen: cs221/03
sources:
  - course: cs221
    lecture: "03"
    timestamps: ["00:10", "09:12", "11:41"]
  - course: cs4756
    lecture: "04"
    timestamps: []
---
# Linear Classifier

A parametric model f(x, W) = Wx + b that maps an input vector x to class scores via a weight matrix W and bias b. Each row of W acts as a template for one class. For a 32x32x3 image (3072-dim), W in R^{10x3072} produces 10 class scores. Cannot separate non-linearly separable data without a feature transform.

## Key Points from Sources

- **cs221 Lecture 03**
- **cs4756 Lecture 04**

## Related Concepts

- [[Hypothesis Class]] (example of) — The set of all (weight, bias) predictors is the hypothesis class
- [[Decision Boundary]] (uses) — The predictor is summarized by its linear boundary
- [[Logit]] (uses) — The prediction is the sign of the logit
- [[Cross-Entropy Loss]] (related to) — Cross-entropy loss is used to train linear classifiers for classification
- [[Neural Network]] (contrasts with) — Neural networks extend linear classifiers by stacking non-linear transformations
