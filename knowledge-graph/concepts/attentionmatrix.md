---
aliases: ["attention weights", "attention map"]
tags: [transformer, attention, interpretability]
type: concept
first_seen: cs4756/25
sources:
  - course: cs4756
    lecture: "25"
    timestamps: []
---
# attention_matrix

The n x n matrix W of attention weights, where W_{i,j} = w_{i,j} represents how much token i attends to token j. Computed as Softmax(Q K^T / sqrt(d_k)). Can be visualized to interpret which token relationships the model has learned.


## Key Points from Sources

- **cs4756 Lecture 25**

## Related Concepts

- [[Query, Key, Value Matrices]] (computed from)
- [[masking]] (modified by)
