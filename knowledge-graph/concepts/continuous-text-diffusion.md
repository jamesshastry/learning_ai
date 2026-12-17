---
aliases: []
tags: [diffusion-llms, embeddings, generation]
type: concept
first_seen: cme295/08
sources:
  - course: cme295
    lecture: "08"
    timestamps: ["21:30", "26:44", "31:05", "32:40"]
---
# Continuous Text Diffusion

Diffusion in embedding space. Token embeddings form a matrix, and Gaussian noise damages that matrix until it is fully noisy. A nearest embedding maps vectors back to tokens. The approach has three problems. Embeddings have thousands of dimensions and most points match no token. The L2 loss trains embeddings instead of tokens. Gaussian noise also may not mean much for text. Clamping and whole-sequence embeddings are two fixes the lecture names.

## Key Points from Sources

- **cme295 Lecture 08**

## Related Concepts

- [[Discrete Diffusion]] (contrasts with) — Discrete work skips embeddings and corrupts tokens
- [[Diffusion Models]] (enabled by) — It copies the image forward and reverse processes
