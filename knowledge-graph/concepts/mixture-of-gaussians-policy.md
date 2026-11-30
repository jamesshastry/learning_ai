---
aliases: ["Gaussian mixture policy", "GMM policy"]
tags: [imitation-learning, generative-models]
type: concept
first_seen: cs224r/02
sources:
  - course: cs224r
    lecture: "02"
    timestamps: ["23:21", "25:30", "39:03"]
---
# Mixture of Gaussians Policy

The network outputs the mean, standard deviation and weight of each of K Gaussian components, and the action is drawn from the mixture. It captures multiple modes but needs K chosen in advance. It is trained by maximizing the mixture density of demo actions.

## Key Points from Sources

- **cs224r Lecture 02**

## Related Concepts

- [[Multimodal Action Distribution]] (uses) — Represents several modes
- [[Diffusion Policy]] (contrasts with) — Less expressive than diffusion in the transport experiment
