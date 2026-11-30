---
aliases: ["Gradient Projection Bottleneck"]
tags: [transformers, optimization]
type: concept
first_seen: cs312/14
sources:
  - course: cs312
    lecture: "14"
    timestamps: []
---
# Gradient Bottleneck

The rank-d unembedding projects gradients onto a d-dimensional subspace in the backward pass, losing 95-99% of the gradient norm in GPT-2, Pythia, Llama-3 and Qwen-3. This hurts learning of the whole network below the head. Factoring the head at higher rank trains up to about 16x faster.

## Key Points from Sources

- **cs312 Lecture 14**

## Related Concepts

- [[Softmax Bottleneck]] (part of) — Backward-pass consequence of the representation bottleneck
