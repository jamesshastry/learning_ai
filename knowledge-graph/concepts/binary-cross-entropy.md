---
aliases: ["BCE", "Log Loss", "log loss", "Logistic Loss"]
tags: [training, theory, loss-functions, classification]
type: concept
first_seen: MIT15.773/02
sources:
  - course: MIT15.773
    lecture: "02"
    timestamps: ["31:58", "29:07"]
  - course: cs221
    lecture: "03"
    timestamps: ["42:46", "43:17", "43:30", "44:12"]
---
# Binary Cross-Entropy

The loss -log sigma(margin), the negative log probability the classifier assigns to the target label. It is smooth, differentiable everywhere, and decays toward but never reaches zero as the margin grows. Optimizing it by gradient descent is how the lecture trains the binary classifier.

## Key Points from Sources

- **MIT15.773 Lecture 02**
- **cs221 Lecture 03**

## Related Concepts

- [[Loss Function]] (part of) — BCE is the standard loss function for binary classification
- [[Categorical Cross-Entropy]] (related to) — Categorical cross-entropy generalizes BCE to multi-class problems
- [[Maximum Likelihood Estimation]] (example of) — It is the negative log likelihood of the targets
- [[Cross-Entropy Loss]] (prerequisite for) — Cross-entropy generalizes it to K classes
- [[Zero-One Loss]] (contrasts with) — Smooth surrogate instead of a step function
