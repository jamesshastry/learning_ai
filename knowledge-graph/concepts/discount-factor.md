---
aliases: ["gamma", "discounting", "Gamma", "Temporal Discounting", "future reward discounting", "discount of the future"]
tags: [discount, infinite-horizon, return, reinforcement-learning, hyperparameter, discount-factor, hyperparameters]
type: concept
first_seen: cs4756/03
sources:
  - course: cs4756
    lecture: "03"
    timestamps: []
  - course: mit-6s191
    lecture: "05"
    timestamps: ["09:31", "10:07"]
  - course: scientific-computing
    lecture: "100"
    timestamps: ["02:33", "02:37"]
  - course: scientific-computing
    lecture: "98"
    timestamps: ["06:22", "16:33"]
  - course: scientific-computing
    lecture: "99"
    timestamps: ["04:05", "04:38"]
---
# Discount Factor

A scalar gamma in [0, 1] that controls the relative weight of future rewards in an infinite-horizon MDP. Rewards t steps in the future are weighted by gamma^t. gamma=0 is fully myopic (only immediate reward); gamma=1 weights all future rewards equally (may not converge). Infinite- horizon MDPs require a discount factor for the return to be bounded. Finite-horizon MDPs do not require discounting (but can use it).

## Key Points from Sources

- **cs4756 Lecture 03**
- **mit-6s191 Lecture 05**
- **scientific-computing Lecture 100**
- **scientific-computing Lecture 98**
- **scientific-computing Lecture 99**

## Related Concepts

- [[Return]] (part of) — The discount factor appears in the discounted return formula.
- [[Infinite-Horizon MDP]] (prerequisite for) — Infinite-horizon MDPs require gamma < 1 for the return sum to converge.
- [[Reward Signal]] (modifies) — The discount factor weights future rewards relative to immediate ones.
- [[Value Function]] (part of) — Applied within the value function to weight future rewards.
- [[Reward Structure]] (related to) — Both are tuned to balance short-term and long-term reward.
- [[Cumulative Reward]] (part of) — Applied to each future reward term to produce decaying weights.
- [[Value Function]] (related to) — Weights the discounted future value term in the recursion.
