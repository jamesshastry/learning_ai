---
aliases: ["Non-linearity", "Non-linear Activation", "transfer function", "ReLU", "tanh", "logistic"]
tags: [architecture, theory, fundamentals, neural-networks, activation-functions]
type: concept
first_seen: MIT15.773/01
sources:
  - course: MIT15.773
    lecture: "01"
    timestamps: ["34:19", "41:46"]
  - course: mit-6s191
    lecture: "01"
    timestamps: ["18:14", "19:00"]
  - course: scientific-computing
    lecture: "29"
    timestamps: ["03:10", "15:01"]
---
# Activation Function

A non-linear transformation applied to the weighted sum of inputs in a neuron, enabling neural networks to learn non-linear decision boundaries. Common examples include sigmoid, ReLU, and tanh.

## Key Points from Sources

- **MIT15.773 Lecture 01**
- **mit-6s191 Lecture 01**
- **scientific-computing Lecture 29**

## Related Concepts

- [[ReLU]] (related to) — ReLU is the most commonly used activation function for hidden layers
- [[Sigmoid]] (related to) — Sigmoid is used as the output activation for binary classification
- [[Perceptron]] (part of) — Applied as the final step in each neuron's computation.
- [[Compositional Function]] (part of) — Activation functions are the building blocks composed across layers.
- [[Backpropagation]] (prerequisite for) — Chosen for easy analytic derivatives so gradients are cheap at scale.
