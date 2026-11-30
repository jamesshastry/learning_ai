---
aliases: ["tensor broadcasting"]
tags: [tensors, numpy]
type: concept
first_seen: cs221/01
sources:
  - course: cs221
    lecture: "01"
    timestamps: ["49:42", "51:14"]
---
# Broadcasting

Implicitly applying a lower-rank tensor to every slice of a higher-rank one. For example, a (2,4,6) tensor times a (6,3) matrix gives (2,4,3) because the matrix is broadcast along the leading (batch) dimension.

## Key Points from Sources

- **cs221 Lecture 01**

## Related Concepts

- [[Matrix Multiplication]] (related to) — Enables batched matmul
- [[Tensor]] (part of) — A rule for operating on tensors of different rank
