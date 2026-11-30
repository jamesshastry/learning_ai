---
aliases: ["SSM"]
tags: [ssm, sequence-models, architecture]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: []
  - course: cs336
    lecture: "18"
    timestamps: ["15:00"]
---
# State-Space Models

Sequence layers with linear temporal dependence and nonlinear input gating, e.g. Mamba $h_t=e^{-\Delta_tA}\odot h_{t-1}+\Delta_tBx_t$. Diagonal-timescale designs (S4, LRU) solved toy tasks but gave LM gains only once input-dependent gating arrived with Mamba. Their capacity is bounded by state size.

## Key Points from Sources

- **cs312 Lecture 12**
- **cs336 Lecture 18**

## Related Concepts

- [[LSTM]] (contrasts with) — Linear versus nonlinear temporal dependence
- [[Associative Memory Capacity]] (related to) — Fixed state bounds storage
- [[Scaling Laws]] (related to) — Foundational concept in modern LLM development
