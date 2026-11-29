---
aliases: ["Laplacian matrix", "del-squared matrix", "matrix A"]
tags: [laplacian, difference-operators]
type: concept
first_seen: scientific-computing/44
sources:
  - course: scientific-computing
    lecture: "44"
    timestamps: ["11:52", "13:48"]
---
# Discretized Laplacian

The matrix representation of the second-derivative operator on a grid, with minus four on the diagonal (minus two from each of the x and y second derivatives) and contributions from the four nearest neighbors off-diagonal.

## Key Points from Sources

- **scientific-computing Lecture 44**

## Related Concepts

- [[Matrix Multiplication as Differentiation]] (example of) — Multiplying a flattened vector by this matrix computes two x plus two y derivatives.
- [[Solving Ax = b]] (composes) — The Laplacian matrix is the A in the linear system for the stream function.
