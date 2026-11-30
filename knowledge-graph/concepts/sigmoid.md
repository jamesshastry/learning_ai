---
aliases: ["Logistic Function", "Sigmoid Function", "sigma(x)"]
tags: [probability, activation, architecture, activation-function]
type: concept
first_seen: cs221/03
sources:
  - course: cs221
    lecture: "03"
    timestamps: ["31:50", "32:44", "34:06", "36:13"]
  - course: cs4756
    lecture: "04"
    timestamps: []
---
# Sigmoid

An activation function sigma(x) = 1 / (1 + e^{-x}) that squashes input to (0, 1). Historically used in hidden layers but largely replaced by ReLU in deep networks. Problems: (1) saturates at extremes, causing vanishing gradients; (2) outputs not zero-centered, slowing convergence; (3) expensive exponential computation. Still used in output layers for binary classification.

## Key Points from Sources

- **cs221 Lecture 03**
- **cs4756 Lecture 04**

## Related Concepts

- [[Binary Cross-Entropy]] (prerequisite for) — Turns the margin into the probability of the target
- [[Softmax]] (prerequisite for) — Softmax generalizes it to K classes
- [[ReLU]] (contrasts with) — ReLU avoids sigmoid's saturation and vanishing gradient problems in hidden layers
- [[Backpropagation]] (related to) — Sigmoid's saturation causes vanishing gradients that impede deep network training
