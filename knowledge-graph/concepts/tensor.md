---
aliases: ["Multidimensional Array", "multi-dimensional array", "multidimensional array", "N-way Array", "torch.Tensor"]
tags: [data, theory, tensors, numpy, foundations, pytorch]
type: concept
first_seen: MIT15.773/03
sources:
  - course: MIT15.773
    lecture: "03"
    timestamps: ["15:49", "17:30"]
  - course: cs221
    lecture: "01"
    timestamps: ["38:12", "39:04", "45:28"]
  - course: cs221
    lecture: "02"
    timestamps: ["00:09", "00:48", "01:17"]
  - course: cs4756
    lecture: "04"
    timestamps: []
---
# Tensor

A generalization of scalars (rank-0), vectors (rank-1), and matrices (rank-2) to arbitrary N dimensions. In PyTorch, tensors are the fundamental data structure: rank-3 tensors for images (H x W x C), rank-4 for image batches (N x H x W x C). PyTorch tensors support automatic gradient computation and can reside on CPU or GPU. Created from data via torch.tensor(), from NumPy via torch.from_numpy().

## Key Points from Sources

- **MIT15.773 Lecture 03**
- **cs221 Lecture 01**
- **cs221 Lecture 02**
- **cs4756 Lecture 04**

## Related Concepts

- [[TensorFlow]] (related to) — TensorFlow processes tensors flowing through neural network layers
- [[Matrix Multiplication]] (uses) — The main tensor operation
- [[Einops]] (prerequisite for) — Einops names tensor dimensions
- [[Einsum]] (prerequisite for) — Einsum is the notation for tensor operations
- [[Gradient]] (related to) — A gradient has the same shape as its input tensor
- [[PyTorch]] (part of) — Tensors are PyTorch's fundamental data structure, analogous to NumPy arrays with GPU support
- [[Backpropagation]] (related to) — PyTorch tensors with requires_grad=True participate in automatic gradient computation
