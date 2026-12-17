---
aliases: ["diffusion LLM", "dLLM", "text diffusion"]
tags: [diffusion-llms, generation, architectures, parallel-decoding, generative-models]
type: concept
first_seen: cme295/08
sources:
  - course: cme295
    lecture: "08"
    timestamps: ["00:13", "17:05", "18:40", "19:56"]
  - course: agentic-ai-summit-2026
    lecture: "61"
    timestamps: ["03:30", "04:34"]
---
# Diffusion Language Model

A model that starts with a fully noisy answer and cleans the whole sequence in a fixed number of steps. The step count is O(diffusion steps), not O(output tokens). It usually uses an encoder-only transformer, so each pass sees the full noisy input with bidirectional attention. Long answers and infilling look good for it. Training cost is the main problem today.

## Key Points from Sources

- **cme295 Lecture 08**
- **agentic-ai-summit-2026 Lecture 61**

## Related Concepts

- [[Autoregressive Language Modeling]] (contrasts with) — Whole sequence in fixed steps, not one token at a time
- [[Transformer Architecture]] (uses) — Encoder-only transformer with bidirectional attention
- [[Discrete Diffusion]] (uses) — The lecture's main formulation masks tokens directly
- [[autoregressive_generation]] (contrasts with) — Replaces sequential token-by-token decoding with parallel denoising.
- [[Discrete Diffusion]] (enabled by) — Requires noising/denoising schemes defined over discrete tokens.
