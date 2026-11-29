---
aliases: ["TD Learning", "TD Update"]
tags: [reinforcement-learning, theory]
type: concept
first_seen: cs4756/07
sources:
  - course: cs4756
    lecture: "07"
    timestamps: []
---
# Temporal Difference Learning

A class of RL methods that update value estimates by bootstrapping from future value estimates rather than waiting for episode completion. The TD error for Q-learning is: δ = r + γ max_{a'} Q(s', a') - Q(s, a). The classic Q-learning update applies: Q(s,a) ← Q(s,a) + α · δ. TD methods combine the tractability of DP (bootstrapping) with the model-free property of Monte Carlo (sampled transitions).

## Key Points from Sources

- **cs4756 Lecture 07**

## Related Concepts

- [[Deep Q-Network]] (related to) — Q-learning uses the TD error as the training signal
- [[Bellman Equation]] (related to) — The TD target r + γ max Q(s', a') is a one-step Bellman estimate
