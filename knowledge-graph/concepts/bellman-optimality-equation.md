---
aliases: ["Bellman Optimality", "Optimal Bellman Equation"]
tags: [reinforcement-learning, math, theory]
type: concept
first_seen: cs224r/06
sources:
  - course: cs224r
    lecture: "06"
    timestamps: ["22:01", "26:49"]
  - course: cs4756
    lecture: "06"
    timestamps: []
---
# Bellman Optimality Equation

The Bellman equation for the optimal value function V*: V*(s) = max_a[R(s,a) + gamma * E_{s'~P(·|s,a)}[V*(s')]]. Unlike the standard Bellman equation which averages over actions under a fixed policy, this takes the maximum over actions, yielding the best achievable value from each state.

## Key Points from Sources

- **cs224r Lecture 06**
- **cs4756 Lecture 06**

## Related Concepts

- [[Q-Learning]] (enables) — Q-learning is a sample-based update toward this equation
- [[Bellman Equation]] (related to) — Replaces expectation over pi with max over a; reduces to Bellman equation when pi is fixed
- [[Value Iteration]] (enables) — Value iteration iteratively applies the Bellman optimality operator
- [[Q-Function]] (related to) — V*(s) = max_a Q*(s,a) connects optimal V and Q via Bellman optimality
