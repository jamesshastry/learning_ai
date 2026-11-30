---
aliases: ["Robbins-Monro Conditions"]
tags: [optimization, convergence, reinforcement-learning, theory]
type: concept
first_seen: cs234/03
sources:
  - course: cs234
    lecture: "03"
    timestamps: ["33:46", "34:38", "56:17"]
  - course: cs234
    lecture: "04"
    timestamps: ["45:12", "45:21"]
---
# Learning Rate Convergence Conditions

Step-size conditions sum of alpha_t = infinity and sum of alpha_t squared < infinity, satisfied for example by alpha_t = 1/t. Together with GLIE (or infinite visitation for Q-learning) they ensure tabular SARSA and Q-learning converge, via stochastic approximation arguments.

## Key Points from Sources

- **cs234 Lecture 03**
- **cs234 Lecture 04**

## Related Concepts

- [[Incremental Monte Carlo]] (component of) — Needed for convergence
- [[Temporal Difference Learning]] (component of) — Same conditions apply
- [[SARSA]] (prerequisite for) — One of the two convergence conditions
- [[Q-Learning]] (prerequisite for) — One of the two convergence conditions
