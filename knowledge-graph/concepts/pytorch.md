---
aliases: ["torch", "PyTorch Framework"]
tags: [deep-learning, tools, pytorch, infrastructure]
type: concept
first_seen: cs221/04
sources:
  - course: cs221
    lecture: "04"
    timestamps: ["00:32", "02:02", "03:05", "10:28", "1:10:28"]
  - course: cs4756
    lecture: "04"
    timestamps: []
---
# PyTorch

An open-source deep learning framework providing: (1) tensors that can live on CPU or GPU; (2) automatic differentiation (autograd) for backpropagation; (3) nn.Module for defining network architectures; (4) optimizers (SGD, Adam) for parameter updates; (5) dataloaders for minibatch iteration. Defines neural networks as Python classes subclassing nn.Module with __init__ (layer definitions) and forward (computation) methods.

## Key Points from Sources

- **cs221 Lecture 04**
- **cs4756 Lecture 04**

## Related Concepts

- [[Computation Graph]] (uses) — Tensors are nodes; backward walks the graph
- [[Backpropagation]] (uses) — Implemented by .backward()
- [[Tensor]] (related to) — PyTorch's fundamental data structure is the tensor, which supports GPU execution and autograd
- [[Backpropagation]] (implements) — PyTorch autograd implements backpropagation through dynamic computational graphs
- [[Neural Network]] (related to) — PyTorch nn.Module provides the framework for defining and training neural networks
