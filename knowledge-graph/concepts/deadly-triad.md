---
aliases: []
tags: [reinforcement-learning, theory, instability, value-learning, offline-rl]
type: concept
first_seen: cs234/04
sources:
  - course: cs234
    lecture: "04"
    timestamps: ["01:02:57", "01:03:46"]
  - course: cs234
    lecture: "10"
    timestamps: ["17:55", "18:00"]
---
# Deadly Triad

The combination of bootstrapping, function approximation and off-policy learning, named by Sutton and Barto, which can produce oscillation or divergence and gives no guarantee of reaching Q star. Intuitively a Bellman backup contracts but fitting the approximator can expand distances.

## Key Points from Sources

- **cs234 Lecture 04**
- **cs234 Lecture 10**

## Related Concepts

- [[Bellman Contraction]] (related to) — Contraction plus expansive projection has no guaranteed fixed point
- [[Deep Q-Network]] (related to) — DQN adds replay and target networks to cope with it
- [[Q-Learning]] (related to) — Failure risk of off-policy bootstrapped learning
