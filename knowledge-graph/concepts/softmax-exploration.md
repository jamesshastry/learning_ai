---
aliases: ["Boltzmann exploration", "Boltzmann Exploration", "Temperature-Based Exploration"]
tags: [exploration, reinforcement-learning]
type: concept
first_seen: cs224r/06
sources:
  - course: cs224r
    lecture: "06"
    timestamps: ["32:04", "32:28"]
  - course: cs4756
    lecture: "07"
    timestamps: []
---
# Softmax Exploration

An exploration strategy for discrete action spaces where action probabilities are proportional to exponentiated Q-values scaled by temperature λ: π_e(a|s) = exp(Q_θ(s,a)/λ) / Σ_{a'} exp(Q_θ(s,a')/λ). As λ → ∞, the policy becomes uniform random (pure exploration). As λ → 0, the policy collapses to greedy (pure exploitation).

## Key Points from Sources

- **cs224r Lecture 06**
- **cs4756 Lecture 07**

## Related Concepts

- [[Epsilon-Greedy Exploration]] (contrasts with) — Q-weighted rather than uniform random exploration
- [[Behavior Policy]] (is a) — Softmax exploration is an alternative behavior policy for Q-learning
