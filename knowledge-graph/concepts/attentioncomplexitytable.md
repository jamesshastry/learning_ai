---
aliases: ["complexity comparison"]
tags: [transformer, RNN, complexity, efficiency]
type: concept
first_seen: cs4756/25
sources:
  - course: cs4756
    lecture: "25"
    timestamps: []
---
# attention_complexity_table

Comparison of per-layer computational complexity, sequential operations, and maximum path length across architecture types:
  Self-Attention:          O(n^2 d),      O(1) sequential,  O(1) path
  Recurrent:               O(n d^2),      O(n) sequential,  O(n) path
  Convolutional:           O(k n d^2),    O(1) sequential,  O(log_k n) path
  Self-Attention (restricted): O(r n d),  O(1) sequential,  O(n/r) path
Self-attention's O(1) path length is its key advantage over RNNs for long-range dependencies, at the cost of O(n^2) memory and compute.


## Key Points from Sources

- **cs4756 Lecture 25**

## Related Concepts

- [[Recurrent Neural Network]] (compares)
- [[Transformer Architecture]] (compares)
