---
aliases: ["WMM", "SE(3) world model"]
tags: [world-models, motion-prediction, se3, transformers, model-predictive-control]
type: concept
first_seen: agentic-ai-summit-2026/73
sources:
  - course: agentic-ai-summit-2026
    lecture: "73"
    timestamps: ["06:52", "07:49", "09:00"]
---
# World Motion Model

A generative world model over SE(3) pose trajectories rather than pixels: 6-DoF pose frames are tokenized and stacked over time with one reference frame per object or rigid body part, trained by denoising sequences in a transformer. Supports future prediction, action-conditioned prediction, inpainting and motion planning, retargeting, dynamics solving, and MPC.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 73**

## Related Concepts

- [[Pixel-Level World Model]] (contrasts with) — predicts only the rigid-frame motion that matters instead of every future pixel
