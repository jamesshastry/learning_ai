---
aliases: []
tags: [image-generation, transformers, architecture]
type: concept
first_seen: cme295/09
sources:
  - course: cme295
    lecture: "09"
    timestamps: ["52:41", "52:53", "52:58"]
---
# Diffusion Transformer

The encoder-like transformer used for image generation, with some changes from the plain encoder. A decoder-only model suits text because it predicts one token at a time. Image generation works on everything at once, so the model has to look at everything at once too.

## Key Points from Sources

- **cme295 Lecture 09**

## Related Concepts

- [[Transformer Architecture]] (example of) — The encoder side, changed for images
- [[VAE]] (related to) — A latent space keeps the computation manageable
