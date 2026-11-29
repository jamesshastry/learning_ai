---
aliases: ["operational intensity", "FLOPs per byte", "compute-to-memory ratio"]
tags: [systems, hardware, performance, optimization]
type: concept
first_seen: cme295/05
sources:
  - course: cme295
    lecture: "05"
    timestamps: ["01:17:22", "01:17:30", "01:20:36"]
  - course: cs336
    lecture: "02"
    timestamps: ["40:37", "46:01"]
---
# Arithmetic Intensity

The ratio of computation performed to memory moved (FLOPs / bytes transferred). Combined with a GPU's peak FLOP/s and memory bandwidth, it determines whether a workload is memory-bound or compute-bound. Autoregressive decode has very low intensity because it loads all weights to produce one token.

## Key Points from Sources

- **cme295 Lecture 05**
- **cs336 Lecture 02**

## Related Concepts

- [[Roofline Analysis]] (prerequisite for) — The x-axis of the roofline plot
- [[Roofline Analysis]] (enables) — Arithmetic intensity is the x-axis of roofline plots
- [[Flash Attention]] (related to) — Flash Attention increases arithmetic intensity by reducing memory movement
