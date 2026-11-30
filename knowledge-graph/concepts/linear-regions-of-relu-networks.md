---
aliases: ["Number of Linear Regions", "Piecewise Linear Regions"]
tags: [theory, complexity]
type: concept
first_seen: cs312/14
sources:
  - course: cs312
    lecture: "14"
    timestamps: []
---
# Linear Regions of ReLU Networks

The number of linear pieces of a ReLU network, counted along a 1-D slice by solving for zeros layer by layer. Hanin and Rolnick find the expected count at init grows roughly linearly with total neurons (about one region per neuron) regardless of depth, and stays near that value during training.

## Key Points from Sources

- **cs312 Lecture 14**

## Related Concepts

- [[Sawtooth Construction]] (contrasts with) — Worst case is exponential in depth, typical case is linear in neurons
- [[Spectral Bias]] (related to) — High frequencies need many regions or large weights
