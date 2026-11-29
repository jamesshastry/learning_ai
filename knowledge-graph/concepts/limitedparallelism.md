---
aliases: ["sequential bottleneck"]
tags: [RNN, efficiency, hardware]
type: concept
first_seen: cs4756/25
sources:
  - course: cs4756
    lecture: "25"
    timestamps: []
---
# limited_parallelism

A property of RNNs where each hidden state h_t depends on h_{t-1}, forcing the computation to proceed step-by-step. This prevents efficient use of parallel hardware (GPUs/TPUs) and results in O(n) sequential operations for a sequence of length n.


## Key Points from Sources

- **cs4756 Lecture 25**

## Related Concepts

- [[Recurrent Neural Network]] (caused by)
- [[Transformer Architecture]] (mitigated by)
