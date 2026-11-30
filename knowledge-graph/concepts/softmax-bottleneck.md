---
aliases: ["Output Rank Bottleneck", "Low-Rank LM Head"]
tags: [transformers, architecture]
type: concept
first_seen: cs312/14
sources:
  - course: cs312
    lecture: "14"
    timestamps: []
---
# Softmax Bottleneck

Because logits are HW^T with hidden size d far below the vocabulary size, the log-probability matrix has rank at most d+1. Being a single matmul at the end of the model, later layers cannot compensate. It is the most consequential expressivity bottleneck in a transformer.

## Key Points from Sources

- **cs312 Lecture 14**

## Related Concepts

- [[Gradient Bottleneck]] (enables) — The same low rank projects gradients in the backward pass
- [[Attention Rank Bottleneck]] (contrasts with) — Attention bottleneck is mid-network and has more copies
