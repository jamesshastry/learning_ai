---
aliases: ["diffusion LLM", "dLLM", "text diffusion"]
tags: [diffusion-llms, parallel-decoding, generative-models]
type: concept
first_seen: agentic-ai-summit-2026/61
sources:
  - course: agentic-ai-summit-2026
    lecture: "61"
    timestamps: ["03:30", "04:34"]
---
# Diffusion Language Model

A language model that produces text by starting from a gibberish token sequence and repeatedly passing it through a neural network (a transformer, in Inception's case) trained to fix the noise in its input, predicting all denoised tokens in parallel rather than one at a time.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 61**

## Related Concepts

- [[Autoregressive Generation]] (contrasts with) — Replaces sequential token-by-token decoding with parallel denoising.
- [[Discrete Diffusion]] (enabled by) — Requires noising/denoising schemes defined over discrete tokens.
