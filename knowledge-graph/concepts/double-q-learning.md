---
aliases: ["double DQN", "double Q-network"]
tags: [q-learning, off-policy, stability]
type: concept
first_seen: cs4756/10
sources:
  - course: cs4756
    lecture: "10"
    timestamps: []
---
# Double Q-Learning

A technique to reduce overestimation bias in Q-learning by maintaining two separate Q-networks and decoupling action selection from action evaluation. One network selects the greedy action (argmax) and the other evaluates its value. This prevents the same network's noise from being amplified by the max operator. In the deep version (Hasselt et al., 2015), a primary network selects the action and a target network evaluates it: Q*(s,a) ≈ r + γ Q_θ'(s', argmax_a' Q_θ(s',a')).

## Key Points from Sources

- **cs4756 Lecture 10**

## Related Concepts

- [[Target Network]] (used with) — Double Q-learning is typically combined with a target network for stability
- [[Overestimation Bias]] (addresses) — Decoupling selection and evaluation reduces positive bias from the max operator
