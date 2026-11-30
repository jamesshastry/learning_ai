---
aliases: ["Backprop", "backprop", "reverse-mode backpropagation", "Reverse-Mode Automatic Differentiation", "Back-propagation", "back prop", "chain rule"]
tags: [training, optimization, backpropagation, algorithm, autodiff, theory, fundamentals, gradient-descent]
type: concept
first_seen: MIT15.773/02
sources:
  - course: MIT15.773
    lecture: "02"
    timestamps: ["56:52", "57:14"]
  - course: cs221
    lecture: "02"
    timestamps: ["50:36", "53:03", "54:08"]
  - course: cs4756
    lecture: "04"
    timestamps: []
  - course: mit-6s191
    lecture: "01"
    timestamps: ["39:54", "41:45"]
  - course: scientific-computing
    lecture: "29"
    timestamps: ["06:46", "13:15"]
---
# Backpropagation

An algorithm for computing gradients of a scalar loss L with respect to all parameters in a neural network by applying the chain rule through the computational graph in reverse order. Each node computes local gradients (dz/dx, dz/dy) during the forward pass and receives an upstream gradient (dL/dz) during the backward pass. The downstream gradient is: dL/dx = (dL/dz) * (dz/dx). Enables O(N) gradient computation for N parameters.

## Key Points from Sources

- **MIT15.773 Lecture 02**
- **cs221 Lecture 02**
- **cs4756 Lecture 04**
- **mit-6s191 Lecture 01**
- **scientific-computing Lecture 29**

## Related Concepts

- [[Gradient Descent]] (enables) — Backprop provides the gradients that gradient descent needs
- [[GPU]] (related to) — Backprop's matrix operations are accelerated by GPU hardware
- [[Topological Sort]] (uses) — Orders the forward and backward passes
- [[Chain Rule]] (uses) — Local backward steps apply the chain rule
- [[Neural Network]] (related to) — Backpropagation is the standard algorithm for training neural networks
- [[PyTorch]] (related to) — PyTorch autograd implements backpropagation automatically via dynamic computational graphs
- [[Gradient Descent]] (prerequisite for) — Supplies the gradients that gradient descent uses to update weights.
