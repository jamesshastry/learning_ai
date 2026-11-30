---
aliases: ["episodic MDP", "fixed-horizon MDP"]
tags: [mdp, horizon, finite-horizon, episodic]
type: concept
first_seen: cs234/02
sources:
  - course: cs234
    lecture: "02"
    timestamps: ["1:08:23", "1:12:04"]
  - course: cs4756
    lecture: "03"
    timestamps: []
---
# Finite-Horizon MDP

An MDP with a fixed number H of decisions. Value iteration over k = 1..H gives V_k and pi_k, the optimal value and policy with k decisions remaining, so the optimal policy is in general not stationary. This contrasts with the infinite-horizon case where it depends only on the state.

## Key Points from Sources

- **cs234 Lecture 02**
- **cs4756 Lecture 03**

## Related Concepts

- [[Value Iteration]] (related to) — Each backup adds one step of horizon
- [[Infinite-Horizon MDP]] (contrasts with) — Infinite horizon gives stationary optimal policy
- [[Markov Decision Process]] (part of) — Finite-horizon is one of the two main MDP variants.
- [[Discount Factor]] (related to) — Finite-horizon MDPs do not require a discount factor for bounded returns.
