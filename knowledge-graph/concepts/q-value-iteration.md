---
aliases: ["Q-Iteration", "Tabular Q-Iteration"]
tags: [reinforcement-learning, dynamic-programming]
type: concept
first_seen: cs4756/07
sources:
  - course: cs4756
    lecture: "07"
    timestamps: []
---
# Q-Value Iteration

A dynamic programming algorithm that iteratively applies the Bellman backup over Q-values: Q_{k+1}(s, a) = R(s, a) + γ E_{s'~P(·|s,a)}[max_{a'} Q_k(s', a')]. Converges to the optimal Q* when run to completion. Still requires the transition dynamics P(·|s,a) to compute the expectation, which motivates approximation by samples.

## Key Points from Sources

- **cs4756 Lecture 07**

## Related Concepts

- [[Value Iteration and Policy Iteration]] (related to) — Q-value iteration is value iteration reformulated in terms of Q(s,a)
- [[Fitted Q-Value Iteration]] (extends) — FQI approximates the expectation in Q-iteration using sampled roll-out data
- [[Bellman Equation]] (implements) — Each backup applies the Bellman optimality equation to update Q
