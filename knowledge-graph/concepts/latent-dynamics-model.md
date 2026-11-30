---
aliases: ["latent-space dynamics"]
tags: [model-based, representation-learning]
type: concept
first_seen: cs224r/11
sources:
  - course: cs224r
    lecture: "11"
    timestamps: ["16:51", "17:54"]
---
# Latent Dynamics Model

Instead of predicting future pixels, encode the observation into a low-dimensional z_t and learn a model predicting z_{t+1}. This reduces compute by discarding irrelevant detail such as exact road texture, but loses information and requires learning a good representation.

## Key Points from Sources

- **cs224r Lecture 11**

## Related Concepts

- [[Dynamics Model]] (related to) — Compressed alternative to modeling in image space
