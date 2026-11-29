---
aliases: ["torch", "PyTorch Framework"]
tags: [pytorch, infrastructure]
type: concept
first_seen: cs4756/04
sources:
  - course: cs4756
    lecture: "04"
    timestamps: []
---
# PyTorch

An open-source deep learning framework providing: (1) tensors that can live on CPU or GPU; (2) automatic differentiation (autograd) for backpropagation; (3) nn.Module for defining network architectures; (4) optimizers (SGD, Adam) for parameter updates; (5) dataloaders for minibatch iteration. Defines neural networks as Python classes subclassing nn.Module with __init__ (layer definitions) and forward (computation) methods.

## Key Points from Sources

- **cs4756 Lecture 04**

## Related Concepts

- [[Tensor]] (related to) — PyTorch's fundamental data structure is the tensor, which supports GPU execution and autograd
- [[Backpropagation]] (implements) — PyTorch autograd implements backpropagation through dynamic computational graphs
- [[Neural Networks]] (related to) — PyTorch nn.Module provides the framework for defining and training neural networks
