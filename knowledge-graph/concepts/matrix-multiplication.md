---
aliases: ["matmul", "matrix product", "matrix-vector multiplication"]
tags: [tensors, numpy, efficiency, matrix-multiplication, linear-algebra]
type: concept
first_seen: cs221/01
sources:
  - course: cs221
    lecture: "01"
    timestamps: ["47:28", "51:58", "53:03"]
  - course: scientific-computing
    lecture: "07"
    timestamps: ["06:06"]
---
# Matrix Multiplication

The bread and butter of deep learning: a 4x6 times 6x3 matrix gives a 4x3 matrix whose entries are inner products of rows and columns. Vectorized versions are far faster than Python triple loops and run on GPUs and across distributed hardware.

## Key Points from Sources

- **cs221 Lecture 01**
- **scientific-computing Lecture 07**

## Related Concepts

- [[Tensor]] (uses) — Operates on tensors
- [[Einops]] (related to) — Einsum generalizes matmul with named axes
- [[Inner Product Correlation]] (related to) — The dot product is a matrix multiplication of a transposed vector with another vector.
- [[Matrix Inverse]] (related to) — Multiplying by the identity leaves a matrix unchanged.
