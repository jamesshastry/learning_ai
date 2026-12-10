---
aliases: []
tags: [capacity, memory]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: ["01:09:00", "01:10:17", "01:11:43", "01:13:23"]
---
# Associative Memory Capacity

How many key-value pairs a state plus readout can hold before interference equals signal. Reading $S=\sum_iv_ik_i^\top$ with key $k_j$ gives the wanted value plus cross-talk from all other pairs. Up to the rank of $S$, orthogonal keys store exactly. An $n$-dimensional vector state holds about $n$ numbers (Collins et al. 2017). In simulation, best linear stores up to the key dimension, delta and outer-product writes do worse, and softmax over a KV cache is far better but uses much more memory. Linear readouts underuse a matrix state.

## Key Points from Sources

- **cs312 Lecture 12**

## Related Concepts

- [[KV Cache]] (related to) — Cache plus softmax has the largest capacity
- [[Linear Attention]] (related to) — Outer-product store has the most interference
- [[Multi-Query Associative Recall]] (related to) — Empirical probe of capacity
