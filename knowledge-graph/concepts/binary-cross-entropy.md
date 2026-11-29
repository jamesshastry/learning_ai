---
aliases: ["BCE", "Log Loss", "Softmax Loss", "Negative Log-Likelihood"]
tags: [training, theory]
type: concept
first_seen: MIT15.773/02
sources:
  - course: MIT15.773
    lecture: "02"
    timestamps: ["31:58", "29:07"]
  - course: cs4756
    lecture: "04"
    timestamps: []
---
# Binary Cross-Entropy

Per-example loss for multi-class classification: L_i = -log(exp(s_{y_i}) / sum_j exp(s_j)), where s_j are raw class scores (logits) and y_i is the correct class index. Equivalent to applying a softmax to the logits and taking the negative log of the correct class probability. Averaged over N examples to give total data loss.

## Key Points from Sources

- **MIT15.773 Lecture 02**
- **cs4756 Lecture 04**

## Related Concepts

- [[Objective Function]] (part of) — BCE is the standard loss function for binary classification
- [[Categorical Cross-Entropy]] (related to) — Categorical cross-entropy generalizes BCE to multi-class problems
- [[Softmax]] (related to) — Cross-entropy loss applies softmax to logits before computing the negative log-probability
- [[Regularization]] (related to) — Regularization loss is added to the data loss (cross-entropy) for the total training objective
