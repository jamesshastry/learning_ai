---
aliases: ["SSM"]
tags: [ssm, sequence-models, architecture]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: ["23:44", "25:43", "55:54", "01:03:51"]
  - course: cs336
    lecture: "18"
    timestamps: ["15:00"]
---
# State-Space Models

Recurrent sequence models with a state carried by a near-identity path, a forget-like decay and a write, like the LSTM. Unlike the LSTM, the gates do not depend on the previous output, so the update is linear in time and can be trained in parallel. Newer ones (Mamba-2, Gated DeltaNet) use matrix states, whose size is not tied to per-step compute. Plain depth-style init tricks without gating failed on language models; capacity is bounded by state size.

## Key Points from Sources

- **cs312 Lecture 12**
- **cs336 Lecture 18**

## Related Concepts

- [[LSTM]] (contrasts with) — Linear versus nonlinear dependence on time
- [[Associative Memory Capacity]] (related to) — Fixed state bounds storage
- [[Scaling Laws]] (related to) — Foundational concept in modern LLM development
