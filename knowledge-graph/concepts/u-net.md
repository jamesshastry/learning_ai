---
aliases: ["Denoising U-Net"]
tags: [architecture]
type: concept
first_seen: MIT15.773/11
sources:
  - course: MIT15.773
    lecture: "11"
    timestamps: ["30:00"]
---
# U-Net

An encoder-decoder neural network architecture with skip connections originally from biomedical image segmentation, used in diffusion models to predict and remove noise at each denoising step, conditioned on timestep and text embeddings.

## Key Points from Sources

- **MIT15.773 Lecture 11**

## Related Concepts

- [[Diffusion Models]] (part of) — U-Net is the neural network that performs the learned denoising process
- [[CLIP]] (related to) — CLIP text embeddings condition the U-Net via cross-attention layers
