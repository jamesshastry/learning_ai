---
aliases: ["Rectified Linear Unit", "rectified linear unit", "Rectifier", "nonlinear transfer function", "ReLU Activation"]
tags: [architecture, optimization, neural-networks, activation, activation-function, activation-functions]
type: concept
first_seen: MIT15.773/01
sources:
  - course: MIT15.773
    lecture: "01"
    timestamps: ["43:28", "45:26"]
  - course: cs221
    lecture: "04"
    timestamps: ["41:24", "41:37", "44:32"]
  - course: cs4756
    lecture: "04"
    timestamps: []
  - course: scientific-computing
    lecture: "86"
    timestamps: ["06:06", "03:04"]
---
# ReLU

An activation function defined as max(0, x). The default choice for hidden layers in modern neural networks. Advantages: computationally cheap, no vanishing gradient for x > 0, fast convergence. Disadvantage: "dying ReLU" — neurons with negative pre-activations output zero gradient, potentially becoming permanently inactive. Addressed by Leaky ReLU (max(0.1x, x)) or ELU.

## Key Points from Sources

- **MIT15.773 Lecture 01**
- **cs221 Lecture 04**
- **cs4756 Lecture 04**
- **scientific-computing Lecture 86**

## Related Concepts

- [[Activation Function]] (part of) — ReLU is the default activation function for hidden layers
- [[Vanishing Gradient Problem]] (contrasts with) — ReLU avoids vanishing gradients since its gradient is 1 for positive inputs
- [[Activation Function]] (example of) — One concrete choice
- [[Dead Neurons]] (related to) — Zero gradient for x <= 0
- [[Neural Network]] (part of) — ReLU is the standard activation function applied in hidden layers
- [[Backpropagation]] (related to) — ReLU's non-saturation for positive inputs prevents vanishing gradients during backprop
- [[Sigmoid]] (contrasts with) — Unlike sigmoid, ReLU does not saturate for large positive inputs
- [[Autoencoder]] (composes) — ReLU layers in the encoder and decoder make the mapping nonlinear.
