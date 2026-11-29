---
aliases: ["DAE"]
tags: [generative-models, representation-learning, denoising]
type: concept
first_seen: cs4756/24
sources:
  - course: cs4756
    lecture: "24"
    timestamps: []
---
# denoising_autoencoder

An autoencoder trained to reconstruct a clean sample x from a corrupted input x_tilde ~ q(x_tilde | x). Forces the model to learn the structure of the data manifold, producing more robust representations. Conceptually motivates the diffusion model's forward/reverse process.


## Key Points from Sources

- **cs4756 Lecture 24**

## Related Concepts

- [[Diffusion Models]] (inspires)
- [[Autoencoder]] (variant of)
