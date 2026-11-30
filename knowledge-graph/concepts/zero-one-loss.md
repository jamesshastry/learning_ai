---
aliases: ["0-1 loss", "misclassification loss"]
tags: [loss-functions, classification]
type: concept
first_seen: cs221/03
sources:
  - course: cs221
    lecture: "03"
    timestamps: ["17:33", "18:34", "26:46", "28:04"]
---
# Zero-One Loss

A loss that is 1 if the prediction differs from the target and 0 otherwise, equivalently 1 when the margin is not positive. Its average over the training set is the error rate. It matches what we care about but is flat almost everywhere, so its gradient is zero and gradient descent cannot optimize it.

## Key Points from Sources

- **cs221 Lecture 03**

## Related Concepts

- [[Binary Cross-Entropy]] (contrasts with) — Logistic loss is a smooth, optimizable replacement
- [[Gradient Descent]] (contrasts with) — Gradient descent gets zero gradient and never moves
