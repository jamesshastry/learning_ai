---
aliases: ["CFG", "Guidance Scale"]
tags: [training, optimization]
type: concept
first_seen: MIT15.773/11
sources:
  - course: MIT15.773
    lecture: "11"
    timestamps: ["01:05:00"]
---
# Classifier-Free Guidance

An inference technique that interpolates between conditional (with text) and unconditional (without text) denoising predictions using a guidance scale parameter, trading off image diversity for stricter text adherence.

## Key Points from Sources

- **MIT15.773 Lecture 11**

## Related Concepts

- [[Stable Diffusion]] (part of) — Classifier-free guidance is a key inference parameter in Stable Diffusion
- [[Diffusion Models]] (related to) — CFG controls the balance between diversity and text fidelity in generation
