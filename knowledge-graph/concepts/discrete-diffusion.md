---
aliases: ["diffusion over discrete data", "text noising"]
tags: [diffusion-llms, discrete-diffusion, generation, generative-models, research-problem]
type: concept
first_seen: cme295/08
sources:
  - course: cme295
    lecture: "08"
    timestamps: ["34:55", "36:26", "39:20", "41:25"]
  - course: agentic-ai-summit-2026
    lecture: "61"
    timestamps: ["02:43"]
---
# Discrete Diffusion

Diffusion where the damage process lives in token space. A categorical distribution and a vocabulary-size transition matrix Q give the chance that token i becomes token j at time t. The lecture uses a mask token as noise and names the formulation D3PM. The captions garble the full expansion of that name.

## Key Points from Sources

- **cme295 Lecture 08**
- **agentic-ai-summit-2026 Lecture 61**

## Related Concepts

- [[Absorbing-State Masking]] (uses) — Masked tokens stay masked in this formulation
- [[ELBO]] (uses) — The lower bound gives a trainable loss
- [[BERT]] (related to) — Both predict masked tokens with an encoder
