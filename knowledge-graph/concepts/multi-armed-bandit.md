---
aliases: ["bandit problem", "k-armed bandit", "Bandit Algorithm"]
tags: [reinforcement-learning, exploration, bandits, algorithms, team-performance]
type: concept
first_seen: cs224r/14
sources:
  - course: cs224r
    lecture: "14"
    timestamps: ["07:31", "08:26"]
  - course: cs234
    lecture: "11"
    timestamps: ["11:36", "13:54", "15:19"]
  - course: cs234
    lecture: "12"
    timestamps: ["06:00", "14:56", "24:04"]
  - course: cs347
    lecture: "08"
    timestamps: []
---
# Multi-Armed Bandit

A form of reinforcement learning with a one-step horizon per episode, no state, and stochastic rewards, as in choosing among restaurants or ads. Because it is the most tractable point on the spectrum from bandits to large MDPs, it is the setting where exploration strategies can be analyzed with regret guarantees.

## Key Points from Sources

- **cs224r Lecture 14**
- **cs234 Lecture 11**
- **cs234 Lecture 12**
- **cs347 Lecture 08**

## Related Concepts

- [[Cumulative Regret]] (uses) — Bandit algorithms are judged by regret over episodes
- [[Upper Confidence Bound]] (prerequisite for) — UCB is a bandit algorithm
- [[Markov Decision Process]] (example of) — Single-state special case where one patient's treatment does not affect the next
- [[Team Structure Adaptation]] (enables) — Powers the search for effective team strategies
