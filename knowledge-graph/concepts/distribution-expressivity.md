---
aliases: ["expressive policy distributions"]
tags: [imitation-learning, generative-models]
type: concept
first_seen: cs224r/02
sources:
  - course: cs224r
    lecture: "02"
    timestamps: ["16:55", "24:31", "46:00"]
---
# Distribution Expressivity

The set of action distributions a policy's output family can represent exactly. A categorical is maximally expressive, a Gaussian is not, and a mixture of Gaussians is strictly more expressive than a Gaussian. It is distinct from network expressivity, so a very large network trained with L2 loss still outputs only a mean.

## Key Points from Sources

- **cs224r Lecture 02**

## Related Concepts

- [[Mean Collapse under L2 Regression]] (contrasts with) — Larger networks do not fix mean prediction
- [[Diffusion Policy]] (related to) — Highly expressive option
