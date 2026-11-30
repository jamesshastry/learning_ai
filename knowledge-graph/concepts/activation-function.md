---
aliases: ["Non-linearity", "nonlinearity", "non-linear activation", "Non-linear Activation", "transfer function", "ReLU", "tanh", "logistic"]
tags: [architecture, theory, neural-networks, nonlinear-models, fundamentals, activation-functions]
type: concept
first_seen: MIT15.773/01
sources:
  - course: MIT15.773
    lecture: "01"
    timestamps: ["34:19", "41:46"]
  - course: cs221
    lecture: "04"
    timestamps: ["40:48", "40:56", "46:02", "46:40"]
  - course: mit-6s191
    lecture: "01"
    timestamps: ["18:14", "19:00"]
  - course: scientific-computing
    lecture: "29"
    timestamps: ["03:10", "15:01"]
---
# Activation Function

A non-linear function mapping a number to a number, applied element-wise to hidden units. Choices include sigmoid, tanh, ReLU, GeLU and Swish. The design trade-off is between linear regions (good gradients) and non-linear regions (expressivity), and zero or near-zero gradients are harmful.

## Key Points from Sources

- **MIT15.773 Lecture 01**
- **cs221 Lecture 04**
- **mit-6s191 Lecture 01**
- **scientific-computing Lecture 29**

## Related Concepts

- [[ReLU]] (related to) — ReLU is the most commonly used activation function for hidden layers
- [[Sigmoid]] (related to) — Sigmoid is used as the output activation for binary classification
- [[Dead Neurons]] (related to) — Zero-gradient regions can produce them
- [[Perceptron]] (part of) — Applied as the final step in each neuron's computation.
- [[Compositional Function]] (part of) — Activation functions are the building blocks composed across layers.
- [[Backpropagation]] (prerequisite for) — Chosen for easy analytic derivatives so gradients are cheap at scale.
