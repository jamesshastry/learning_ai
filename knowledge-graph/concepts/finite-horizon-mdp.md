---
aliases: ["episodic MDP", "fixed-horizon MDP"]
tags: [mdp, finite-horizon, episodic]
type: concept
first_seen: cs4756/03
sources:
  - course: cs4756
    lecture: "03"
    timestamps: []
---
# Finite-Horizon MDP

An MDP with a fixed time horizon T: t = 0, 1, 2, ..., T. The episode terminates after exactly T steps. The return is the undiscounted sum of T rewards. Does not require a discount factor (though one may be used).

## Key Points from Sources

- **cs4756 Lecture 03**

## Related Concepts

- [[Markov Decision Process]] (part of) — Finite-horizon is one of the two main MDP variants.
- [[Infinite-Horizon MDP]] (contrasts with) — Finite-horizon MDPs terminate; infinite-horizon MDPs run forever.
- [[Discount Factor]] (related to) — Finite-horizon MDPs do not require a discount factor for bounded returns.
