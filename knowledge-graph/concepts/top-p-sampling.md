---
aliases: ["nucleus sampling", "top-k sampling"]
tags: [decoding, sampling, llm-fundamentals]
type: concept
first_seen: cme295/02
sources:
  - course: cme295
    lecture: "02"
    timestamps: ["01:27:03", "01:27:20"]
  - course: cs329z
    lecture: "02"
    timestamps: ["09:04", "09:20", "10:31"]
---
# Top-p Sampling

Stochastic decoding that samples the next token from a truncated distribution: top-k keeps the k most probable tokens, and top-p keeps the smallest set of tokens whose cumulative probability reaches p. Unlike greedy decoding and beam search, which are deterministic and can feel robotic, it gives varied but plausible outputs.

## Key Points from Sources

- **cme295 Lecture 02**
- **cs329z Lecture 02**

## Related Concepts

- [[Sampling Temperature]] (related to) — temperature reshapes the distribution that top-p truncates
- [[Next-Token Prediction]] (uses) — Samples from the predicted distribution
