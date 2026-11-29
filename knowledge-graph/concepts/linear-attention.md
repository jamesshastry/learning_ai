---
aliases: ["recurrent attention", "softmax-free attention", "associative attention"]
tags: [architecture, long-context, optimization]
type: concept
first_seen: cmu-agents-f26/03
sources:
  - course: cmu-agents-f26
    lecture: "03"
    timestamps: ["20:08", "25:01"]
  - course: cs336
    lecture: "04"
    timestamps: ["06:00", "09:07"]
---
# Linear Attention

Attention mechanism that drops the softmax normalization, enabling matrix multiplication reordering via associativity: Q(K^T V) instead of (QK^T)V. Changes complexity from O(N^2 D) to O(N D^2). Has an equivalent RNN form for efficient inference with constant-size state.

## Key Points from Sources

- **cmu-agents-f26 Lecture 03**
- **cs336 Lecture 04**

## Related Concepts

- [[Dense Attention]] (contrasts with) — It trades exact pairwise access for more favorable scaling.
- [[Mamba]] (prerequisite for) — Mamba 2 extends linear attention with input-dependent gating
