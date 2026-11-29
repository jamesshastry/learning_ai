---
aliases: ["Bellman Optimality", "Optimal Bellman Equation"]
tags: [theory, reinforcement-learning]
type: concept
first_seen: cs4756/06
sources:
  - course: cs4756
    lecture: "06"
    timestamps: []
---
# Bellman Optimality Equation

The Bellman equation for the optimal value function V*: V*(s) = max_a[R(s,a) + gamma * E_{s'~P(·|s,a)}[V*(s')]]. Unlike the standard Bellman equation which averages over actions under a fixed policy, this takes the maximum over actions, yielding the best achievable value from each state.

## Key Points from Sources

- **cs4756 Lecture 06**

## Related Concepts

- [[Bellman Equation]] (related to) — Replaces expectation over pi with max over a; reduces to Bellman equation when pi is fixed
- [[Value Iteration and Policy Iteration]] (enables) — Value iteration iteratively applies the Bellman optimality operator
- [[Q-Function]] (related to) — V*(s) = max_a Q*(s,a) connects optimal V and Q via Bellman optimality
