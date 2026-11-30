---
aliases: ["deep set"]
tags: [architecture, meta-learning]
type: concept
first_seen: cs224r/13
sources:
  - course: cs224r
    lecture: "13"
    timestamps: ["32:35", "32:47"]
---
# Deep Sets

A feedforward network applied to each transition, with embeddings averaged across the context, used instead of an RNN or Transformer as the experience encoder. It is computationally fast because everything parallelizes and is surprisingly expressive. PEARL uses this style with SAC.

## Key Points from Sources

- **cs224r Lecture 13**

## Related Concepts

- [[PEARL]] (component of) — Context encoder for PEARL
- [[Black-Box Meta-RL]] (related to) — Alternative to RNN or Transformer memory
