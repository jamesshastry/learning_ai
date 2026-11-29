---
aliases: ["Boltzmann Exploration", "Temperature-Based Exploration"]
tags: [reinforcement-learning, exploration]
type: concept
first_seen: cs4756/07
sources:
  - course: cs4756
    lecture: "07"
    timestamps: []
---
# Softmax Exploration

An exploration strategy for discrete action spaces where action probabilities are proportional to exponentiated Q-values scaled by temperature λ: π_e(a|s) = exp(Q_θ(s,a)/λ) / Σ_{a'} exp(Q_θ(s,a')/λ). As λ → ∞, the policy becomes uniform random (pure exploration). As λ → 0, the policy collapses to greedy (pure exploitation).

## Key Points from Sources

- **cs4756 Lecture 07**

## Related Concepts

- [[Epsilon-Greedy]] (contrasts with) — Epsilon-greedy is a hard switch; softmax provides a smooth distribution over actions
- [[Exploration Policy]] (is a) — Softmax exploration is an alternative behavior policy for Q-learning
