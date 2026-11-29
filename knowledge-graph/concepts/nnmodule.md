---
aliases: ["PyTorch Module", "torch.nn.Module"]
tags: [pytorch, architecture]
type: concept
first_seen: cs4756/04
sources:
  - course: cs4756
    lecture: "04"
    timestamps: []
---
# nn.Module

The base class for all neural network modules in PyTorch. Subclasses define layers in __init__ (e.g., nn.Linear) and the forward computation in forward(self, x). PyTorch automatically tracks all nn.Module parameters for gradient computation and optimizer updates. Modules are composable: a module can contain other modules as attributes. net.train() and net.eval() toggle training vs. inference mode (affecting dropout, batch norm, etc.).

## Key Points from Sources

- **cs4756 Lecture 04**

## Related Concepts

- [[PyTorch]] (part of) — nn.Module is the foundational class for neural network definition in PyTorch
- [[Backpropagation]] (related to) — PyTorch tracks nn.Module parameters and computes their gradients via autograd
