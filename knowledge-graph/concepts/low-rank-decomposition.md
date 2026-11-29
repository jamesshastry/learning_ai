---
aliases: ["Low-Rank Factorization", "Matrix Factorization"]
tags: [theory, optimization]
type: concept
first_seen: MIT15.773/10
sources:
  - course: MIT15.773
    lecture: "10"
    timestamps: ["15:00"]
---
# Low-Rank Decomposition

The mathematical insight behind LoRA: weight updates during fine-tuning have low intrinsic dimensionality, so a full weight update matrix W (d x d) can be approximated as a product of two small matrices B (d x r) and A (r x d) where r is much smaller than d.

## Key Points from Sources

- **MIT15.773 Lecture 10**

## Related Concepts

- [[LoRA Fine-Tuning]] (enables) — Low-rank decomposition is the mathematical foundation of the LoRA method
