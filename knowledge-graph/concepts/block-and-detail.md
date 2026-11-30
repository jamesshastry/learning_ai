---
aliases: ["Block and Detail Scaffolding"]
tags: [generative-ai, sketching, content-creation]
type: concept
first_seen: cs347/12
sources:
  - course: cs347
    lecture: "12"
    timestamps: []
---
# Block and Detail

A sketch-to-image tool (Sarukkai et al., UIST 2024) modeled on how artists block out composition and then add detail. Blocking strokes (green) are loose guides for placement and form, detail strokes (black) are followed closely, and blank canvas is "not yet decided". Each round of generated samples scaffolds the next sketch.

## Key Points from Sources

- **cs347 Lecture 12**

## Related Concepts

- [[Iterative Refinement]] (example of) — Refines through sketch, sample, and re-sketch rounds
- [[ControlNet]] (contrasts with) — Compared against ControlNet in the slides
- [[Diffusion Models]] (uses) — Generates samples from the sketch with a diffusion model
