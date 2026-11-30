---
aliases: ["black-box meta-reinforcement learning", "memory-based meta-RL"]
tags: [meta-learning, reinforcement-learning, sequence-models]
type: concept
first_seen: cs224r/13
sources:
  - course: cs224r
    lecture: "13"
    timestamps: ["20:22", "24:51", "52:49"]
---
# Black-Box Meta-RL

A class of meta-RL methods that train a sequence model with memory (RNN, Transformer, attention plus convolution, or a deep set) as pi(a | s, D_tr), taking states, rewards and optionally actions from all experience so far in the current MDP. It is trained with a standard RL algorithm across many MDPs. It is general and expressive but hard to optimize, and inherits sample efficiency from the outer RL optimizer.

## Key Points from Sources

- **cs224r Lecture 13**

## Related Concepts

- [[Meta-Reinforcement Learning]] (example of) — One family of meta-RL algorithm
- [[Recurrent Neural Network]] (uses) — RL2 used a vanilla RNN as the memory model
- [[In-Context Learning]] (related to) — Adaptation happens through the context rather than gradient updates
