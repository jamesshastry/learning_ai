---
aliases: ["Contrastive Language-Image Pre-training"]
tags: [architecture, training, vision, multimodal, contrastive-learning]
type: concept
first_seen: MIT15.773/11
sources:
  - course: MIT15.773
    lecture: "11"
    timestamps: ["40:00"]
  - course: cme295
    lecture: "09"
    timestamps: ["44:50", "45:10", "45:37"]
---
# CLIP

Contrastive language image pretraining, which aligns the space learned for images with the space learned for text. An image encoder and a text encoder train on datasets of images and captions. Contrastive learning pushes the model to give each image its highest similarity with its own caption, so captions can be free-form text rather than a category. The lecture does not cover the loss.

## Key Points from Sources

- **MIT15.773 Lecture 11**
- **cme295 Lecture 09**

## Related Concepts

- [[Stable Diffusion]] (enables) — CLIP text embeddings condition the U-Net denoising process via cross-attention
- [[Diffusion Models]] (related to) — CLIP provides the text conditioning that guides diffusion image generation
- [[vision_transformer]] (related to) — CLIP adds free-form text where ViT gives a class
