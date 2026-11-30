---
aliases: ["pi beta", "data-collecting policy", "Behavior Policy", "Exploration Strategy", "Exploration Policy"]
tags: [reinforcement-learning, offline-rl, policy, exploration]
type: concept
first_seen: cs224r/07
sources:
  - course: cs224r
    lecture: "07"
    timestamps: ["14:44", "15:11"]
  - course: cs234
    lecture: "04"
    timestamps: ["33:59", "47:26"]
  - course: cs234
    lecture: "10"
    timestamps: ["20:45", "21:00"]
  - course: cs4756
    lecture: "07"
    timestamps: []
---
# Behavior Policy

A policy π_e used during data collection that differs from the greedy target policy, designed to cover more of the state-action space. Common strategies: (1) ε-greedy: takes the greedy action with probability 1-ε, a random action with probability ε; (2) Softmax/Boltzmann: π_e(a|s) = exp(Q_θ(s,a)/λ) / Σ exp(Q_θ(s,a')/λ), where λ is temperature. Higher λ → more exploration; lower λ → more exploitation.

## Key Points from Sources

- **cs224r Lecture 07**
- **cs234 Lecture 04**
- **cs234 Lecture 10**
- **cs4756 Lecture 07**

## Related Concepts

- [[Offline Reinforcement Learning]] (component of) — The offline dataset is sampled from it
- [[Distribution Shift]] (related to) — The learned policy drifts away from it
- [[On-Policy vs Off-Policy]] (related to) — The distinction depends on whether behavior equals target policy
- [[Importance Sampling]] (prerequisite for) — Appears in the denominator of the weights
- [[Epsilon-Greedy Exploration]] (is a) — Epsilon-greedy is the simplest and most common exploration policy
- [[Softmax Exploration]] (is a) — Softmax exploration is a differentiable alternative to epsilon-greedy
- [[Q-Learning]] (used in) — Q-learning collects data using an exploration policy separate from the target policy
