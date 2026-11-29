---
aliases: ["VI", "value iteration", "policy iteration", "dynamic programming"]
tags: [algorithm, dynamic-programming, reinforcement-learning, theory, model-free]
type: concept
first_seen: cs4756/06
sources:
  - course: cs4756
    lecture: "06"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
---
# Value Iteration and Policy Iteration

Two dynamic programming methods for solving MDPs. Value iteration initializes V_0 and repeatedly applies the Bellman equation to compute V_{i+1}, then extracts a greedy policy at the end — it tracks only the value function. Policy iteration initializes a policy π_0 and alternates policy evaluation (compute V^{π_i}) with policy improvement (compute π_{i+1}) — it tracks both the policy and the value function.

## Key Points from Sources

- **cs4756 Lecture 06**
- **cs4756 Lecture 20**

## Related Concepts

- [[Bellman Optimality Equation]] (related to) — Each VI update is one application of the Bellman optimality operator
- [[Policy Iteration]] (related to) — VI tracks only the value function; PI tracks both policy and value function
- [[Q-Value Function]] (related to) — The Q_i(s,a) intermediate quantity in VI is the Q-value at iteration i
- [[Policy Evaluation]] (related to) — VI replaces the expectation over pi in policy evaluation with a max over actions
- [[Value and Q Functions]] (part of) — Both methods are built on the Bellman equations for value and Q functions
- [[Markov Decision Process]] (related to) — These are exact planning methods for a known MDP
