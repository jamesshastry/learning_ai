---
aliases: []
tags: [stochasticity, dynamics, edge-of-stability]
type: concept
first_seen: cs312/03
sources:
  - course: cs312
    lecture: "03"
    timestamps: ["46:34", "46:48", "48:02", "48:25", "49:15"]
---
# Chaotic Training Dynamics

Treating SGD as a chaotic system: infinitesimal perturbations amplify until runs are as different as fresh draws, unlike gradient descent plus small noise or Brownian motion. Even full-batch gradient descent with a large learning rate shows random-looking spikes in the Edge of Stability paper, so deterministic training can look stochastic.

## Key Points from Sources

- **cs312 Lecture 03**

## Related Concepts

- [[Training Randomness Sources]] (related to) — Amplification equalizes the effect of each source
- [[Stochastic Gradient Descent]] (related to) — Mental model for how SGD amplifies perturbations
