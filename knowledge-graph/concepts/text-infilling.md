---
aliases: ["infilling"]
tags: [coding, generation, diffusion-llms]
type: concept
first_seen: cme295/08
sources:
  - course: cme295
    lecture: "08"
    timestamps: ["07:12", "01:47:19", "01:47:32"]
---
# Text Infilling

Filling a gap when context exists on both sides. Coding is the lecture's example, since new code often sits between code that is already written. Causal attention cannot see what comes after. Bidirectional attention can, and fast feedback loops make the speed useful too. The captions mangle the term a bit.

## Key Points from Sources

- **cme295 Lecture 08**

## Related Concepts

- [[Diffusion Language Model]] (enabled by) — The whole noisy answer and its context stay visible
- [[Autoregressive Language Modeling]] (contrasts with) — Past-only context is the limit this task exposes
