---
aliases: ["Contrastive Language-Image Pre-training"]
tags: [architecture, training]
type: concept
first_seen: MIT15.773/11
sources:
  - course: MIT15.773
    lecture: "11"
    timestamps: ["40:00"]
---
# CLIP

A model trained on 400M image-text pairs using contrastive learning to produce aligned embeddings where text descriptions and corresponding images map to nearby vectors in a shared space, enabling text-guided image generation.

## Key Points from Sources

- **MIT15.773 Lecture 11**

## Related Concepts

- [[Stable Diffusion]] (enables) — CLIP text embeddings condition the U-Net denoising process via cross-attention
- [[Diffusion Models]] (related to) — CLIP provides the text conditioning that guides diffusion image generation
