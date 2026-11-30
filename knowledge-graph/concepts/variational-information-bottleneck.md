---
aliases: ["information bottleneck regularization"]
tags: [representation-learning, regularization]
type: concept
first_seen: cs224r/14
sources:
  - course: cs224r
    lecture: "14"
    timestamps: ["47:19", "48:38", "49:22", "49:41"]
---
# Variational Information Bottleneck

A way to force a network representation to discard information: add Gaussian noise to z and penalize the magnitude of z, which is equivalent to minimizing the KL divergence between the Gaussian encoder distribution and a unit Gaussian. Noise alone fails because the network can scale up z to swamp it.

## Key Points from Sources

- **cs224r Lecture 14**

## Related Concepts

- [[Latent Task Representation]] (enables) — Produces the compressed task representation
- [[KL Divergence]] (uses) — The magnitude penalty equals KL to the unit Gaussian
