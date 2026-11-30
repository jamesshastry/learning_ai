---
aliases: []
tags: [deep-rl, exploration, bayesian]
type: concept
first_seen: cs234/13
sources:
  - course: cs234
    lecture: "13"
    timestamps: ["38:50", "01:05:06"]
---
# Bootstrapped DQN

An approximate Thompson sampling method for deep RL (Osband et al. 2016) that trains several DQN agents on bootstrapped samples of data, acting with the learned ensemble as a coarse posterior approximation. It gave some gain but was weaker than reward-bonus methods.

## Key Points from Sources

- **cs234 Lecture 13**

## Related Concepts

- [[Deep Q-Network]] (uses) — Ensemble of DQNs
- [[Posterior Sampling]] (related to) — Approximates a posterior over Q star
