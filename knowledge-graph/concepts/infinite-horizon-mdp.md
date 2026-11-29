---
aliases: ["continuing MDP", "discounted MDP"]
tags: [mdp, infinite-horizon, discounting]
type: concept
first_seen: cs4756/03
sources:
  - course: cs4756
    lecture: "03"
    timestamps: []
---
# Infinite-Horizon MDP

An MDP with no terminal state that runs forever: t = 0, 1, 2, ... To ensure the return is bounded, a discount factor gamma in [0, 1) is applied. Rewards closer in time receive higher weight (gamma^t).

## Key Points from Sources

- **cs4756 Lecture 03**

## Related Concepts

- [[Markov Decision Process]] (part of) — Infinite-horizon is one of the two main MDP variants.
- [[Finite-Horizon MDP]] (contrasts with) — Infinite-horizon MDPs never terminate; finite-horizon MDPs have a fixed endpoint.
- [[Discount Factor]] (prerequisite for) — A discount factor is needed to keep the return bounded in an infinite-horizon MDP.
