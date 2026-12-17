---
aliases: ["absorbing state formulation"]
tags: [diffusion-llms, discrete-diffusion, probability]
type: concept
first_seen: cme295/08
sources:
  - course: cme295
    lecture: "08"
    timestamps: ["42:08", "43:17", "43:49", "01:21:55"]
---
# Absorbing-State Masking

A forward process where a clean token becomes a mask with probability beta_t at step t, and a masked token never comes back. Alpha_t is the chance that a token stays unmasked from step 0 to step t. With independent steps, alpha_t is the product of (1 - beta_k). A linear schedule sets alpha_t = 1 - t, so the mask probability is exactly t.

## Key Points from Sources

- **cme295 Lecture 08**

## Related Concepts

- [[Discrete Diffusion]] (part of) — This is the noise process the lecture derives from
- [[Masked Language Modeling]] (related to) — Both hide tokens, but masking here runs over noise levels
