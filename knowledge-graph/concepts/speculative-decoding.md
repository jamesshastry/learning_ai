---
aliases: ["speculative sampling", "draft-and-verify decoding", "spec decoding", "speculative execution", "spec decode", "draft-verify decoding"]
tags: [inference, decoding, sampling, llm-systems, diffusion-llms, efficiency, optimization, infrastructure]
type: concept
first_seen: cme295/05
sources:
  - course: cme295
    lecture: "05"
    timestamps: ["01:32:58", "01:33:52", "01:35:00", "01:41:53", "01:44:08"]
  - course: cme295
    lecture: "08"
    timestamps: ["01:46:01", "01:46:20", "01:46:37"]
  - course: cs329z
    lecture: "02"
    timestamps: ["57:39", "58:29", "59:20"]
  - course: cs336
    lecture: "01"
    timestamps: ["43:15"]
  - course: cs336
    lecture: "10"
    timestamps: ["45:00"]
---
# Speculative Decoding

A draft model proposes k tokens and the target model scores them all in one parallel pass. Each token x is accepted with probability min(1, T(x)/D(x)); on rejection, a replacement is sampled from the residual max(0, T - D), normalized. This rejection scheme provably reproduces the target distribution exactly, and the verification pass also yields one bonus token for free.

## Key Points from Sources

- **cme295 Lecture 05**
- **cme295 Lecture 08**
- **cs329z Lecture 02**
- **cs336 Lecture 01**
- **cs336 Lecture 10**

## Related Concepts

- [[Rejection Sampling]] (uses) — Acceptance/residual rule guarantees the target distribution
- [[Distillation]] (uses) — Distilling the draft from the target raises acceptance rates
- [[Multi-Token Prediction]] (related to) — Self-drafting alternative to a separate draft model
- [[Diffusion Language Model]] (uses) — The diffusion model plays the parallel drafter
- [[Autoregressive Language Modeling]] (uses) — The autoregressive model verifies the draft
- [[Prefill vs Decode]] (related to) — Turns memory-bound decode into more compute-efficient parallel verification
- [[KV Cache]] (related to) — Speculative decoding leverages KV cache for efficient parallel verification
