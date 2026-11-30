---
aliases: ["Conditional Control for Text-to-Image Diffusion"]
tags: [generative-ai, diffusion, control]
type: concept
first_seen: cs347/12
sources:
  - course: cs347
    lecture: "12"
    timestamps: []
---
# ControlNet

An approach (Zhang, Rao, Agrawala, ICCV 2023) that adds conditional control to text-to-image diffusion models. The user provides a conditioning image (edge map, pose skeleton, segmentation map, sketch) that places spatially localized constraints on the output, while the prompt varies content and style.

## Key Points from Sources

- **cs347 Lecture 12**

## Related Concepts

- [[Diffusion Models]] (uses) — Extends text-to-image diffusion
- [[Spatial Control Problem in Text-to-Image Generation]] (enables) — Solves the lack of spatial control from prompts
- [[Block and Detail]] (contrasts with) — Block and Detail is compared against it and treats sketch strokes with different strictness
