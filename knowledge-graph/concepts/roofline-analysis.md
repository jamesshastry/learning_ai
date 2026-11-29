---
aliases: ["roofline model", "ridge point", "roofline plot"]
tags: [systems, hardware, performance, optimization]
type: concept
first_seen: cme295/05
sources:
  - course: cme295
    lecture: "05"
    timestamps: ["01:20:54", "01:21:19", "01:21:56", "01:22:11"]
  - course: cs336
    lecture: "02"
    timestamps: ["54:51"]
---
# Roofline Analysis

A plot of achievable throughput (FLOP/s) against arithmetic intensity. It rises linearly in the memory-bound region and is flat at peak compute in the compute-bound region, meeting at the ridge point. Decode sits in the memory-bound region, while well-optimized prefill (for example with FlashAttention) should be compute-bound.

## Key Points from Sources

- **cme295 Lecture 05**
- **cs336 Lecture 02**

## Related Concepts

- [[Arithmetic Intensity]] (uses) — Plots throughput as a function of intensity
- [[Prefill vs Decode]] (related to) — Places decode as memory-bound and prefill as compute-bound
- [[Arithmetic Intensity]] (part of) — Roofline analysis uses arithmetic intensity as the independent variable
