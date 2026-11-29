---
aliases: ["ε-Greedy", "Epsilon-Greedy Policy"]
tags: [reinforcement-learning, exploration]
type: concept
first_seen: cs4756/07
sources:
  - course: cs4756
    lecture: "07"
    timestamps: []
---
# Epsilon-Greedy

An exploration strategy where with probability ε a random action is chosen uniformly, and with probability 1-ε the greedy action argmax_a Q_θ(s,a) is chosen. Formally: π_e(a|s) = (1-ε) if a = argmax Q_θ(s,a), else ε/(|A|-1). ε is typically annealed from 1.0 to a small value (e.g., 0.1) over training.

## Key Points from Sources

- **cs4756 Lecture 07**

## Related Concepts

- [[Exploration Policy]] (is a) — Epsilon-greedy is the canonical exploration policy for discrete Q-learning
- [[Softmax Exploration]] (contrasts with) — Softmax provides a smooth probability distribution; ε-greedy is binary
