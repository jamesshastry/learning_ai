---
aliases: ["negative log-likelihood imitation loss"]
tags: [imitation-learning, objective]
type: concept
first_seen: cs224r/02
sources:
  - course: cs224r
    lecture: "02"
    timestamps: ["37:58", "38:41", "47:12"]
---
# Behavior Cloning Log-Likelihood Objective

The shared training objective for generative policies, $\min_\theta -\mathbb{E}_{(s,a)\sim\mathcal{D}}[\log\pi_\theta(a\mid s)]$. It maximizes the probability of demo actions under the policy. For a GMM one differentiates the density, and for autoregressive models it becomes a sum of cross-entropy losses.

## Key Points from Sources

- **cs224r Lecture 02**

## Related Concepts

- [[Imitation Learning]] (component of) — The core loss of version 1
- [[Mixture of Gaussians Policy]] (related to) — One instantiation
