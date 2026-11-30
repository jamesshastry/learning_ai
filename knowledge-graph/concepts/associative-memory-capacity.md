---
aliases: []
tags: [capacity, memory]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: []
---
# Associative Memory Capacity

How many key-value pairs a state plus readout can store before interference equals signal. With $d_k=64$: outer product about 64, best linear and ReLU MLP about 128, squared-ReLU about 2,700, cubed-ReLU about 35,000, softmax over a cache about $e^{14}\approx1.2$M. Linear readouts underuse the state, and probe benchmarks like MQAR can mislead.

## Key Points from Sources

- **cs312 Lecture 12**

## Related Concepts

- [[KV Cache]] (related to) — Cache plus softmax has the largest capacity
- [[Linear Attention]] (related to) — Outer-product store holds about $d_k$ pairs
