---
aliases: ["fitted Q iteration", "FQI", "Fitted Q-Iteration"]
tags: [reinforcement-learning, dynamic-programming, off-policy]
type: concept
first_seen: cs224r/T1
sources:
  - course: cs224r
    lecture: "T1"
    timestamps: ["04:47", "05:15", "08:46", "10:25"]
  - course: cs4756
    lecture: "07"
    timestamps: []
---
# Fitted Q-Value Iteration

A batch offline RL algorithm that approximates Q-value iteration using a fixed dataset D = {(s_i, a_i, s_i', r_i)}. Each iteration: (1) compute regression targets y_i = R(s_i, a_i) + γ max_{a'} Q_θ(s_i', a'), treating them as constants (target network); (2) minimize MSE: θ = argmin (1/2) Σ (Q_θ(s_i, a_i) - y_i)². Because y_i depends only on the transition tuple, FQI is an off-policy learner — data from any behavior policy is valid.

## Key Points from Sources

- **cs224r Lecture T1**
- **cs4756 Lecture 07**

## Related Concepts

- [[Bellman Optimality Equation]] (uses) — The fixed point it iterates toward
- [[Q-Learning]] (prerequisite for) — Q-learning replaces the exact expectation with samples and a network
- [[Q-Learning]] (related to) — Q-learning is online FQI with SGD updates
- [[Target Network]] (uses) — The y_i computation uses a frozen target network to stabilize training
- [[Replay Buffer]] (uses) — FQI stores transitions in a dataset (replay buffer) for regression
- [[Off-Policy Learning]] (is a) — FQI is off-policy because transitions are independent of the behavior policy
