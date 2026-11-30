---
aliases: ["initializing RL from prior data"]
tags: [offline-to-online, pre-training, open-problems]
type: concept
first_seen: cs224r/18
sources:
  - course: cs224r
    lecture: "18"
    timestamps: ["07:52", "08:52", "10:11"]
---
# Prior Data Initialization

The default way to use prior knowledge in RL is to initialize weights from a pre-trained model and fill the replay buffer with offline data. Ball et al. (2023) initialize only the buffer and found pre-training the weights did worse, possibly because the pre-trained output layer is too deterministic to explore well. It leaves open how to use abstract knowledge and how to go beyond the prior.

## Key Points from Sources

- **cs224r Lecture 18**

## Related Concepts

- [[Replay Buffer]] (uses) — Buffer is seeded with offline data
- [[Exploration vs Exploitation]] (related to) — Deterministic pre-trained policies explore poorly
