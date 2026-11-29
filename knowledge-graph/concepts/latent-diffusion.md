---
aliases: ["LDM", "Latent Generative Modeling", "Learned JPEG"]
tags: [architecture, optimization, training, efficiency]
type: concept
first_seen: MIT15.773/11
sources:
  - course: MIT15.773
    lecture: "11"
    timestamps: ["50:00"]
  - course: cs153
    lecture: "09"
    timestamps: ["07:50", "07:55", "08:07"]
---
# Latent Diffusion

Training generative models in a compressed latent space rather than raw pixel space. A compression model (like a learned JPEG codec) finds perceptually equivalent but lower-dimensional representations, enabling orders-of-magnitude compute savings while matching quality of pixel-space training.

## Key Points from Sources

- **MIT15.773 Lecture 11**
- **cs153 Lecture 09**

## Related Concepts

- [[Diffusion Models]] (related to) — Latent diffusion applies the diffusion process in compressed latent space
- [[VAE]] (related to) — A pretrained VAE compresses images to and from the latent space
- [[Stable Diffusion]] (prerequisite for) — Stable Diffusion is an implementation of latent diffusion
- [[Adversarial Diffusion Distillation]] (enables) — Latent diffusion models are the base from which distillation produces faster variants.
- [[Natural vs Unnatural Representations]] (related to) — Latent diffusion compresses the redundancy inherent in natural visual representations.
