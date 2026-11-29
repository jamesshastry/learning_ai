---
aliases: ["PBRS", "potential function shaping"]
tags: [reward, shaping, theory, potential-function]
type: concept
first_seen: cs4756/13
sources:
  - course: cs4756
    lecture: "13"
    timestamps: []
---
# Potential-Based Reward Shaping

A reward shaping function of the form F(s,a,s') = gamma*Phi(s') - Phi(s), where Phi: S -> R is a potential function. Proven by Ng, Harada, Russell (1999) to be the only form of shaping that does not change the optimal policy pi*. The value function shifts by Phi(s), but arg max_a Q(s,a) is unchanged since Phi(s) is constant w.r.t. action.

## Key Points from Sources

- **cs4756 Lecture 13**

## Related Concepts

- [[Reward Shaping]] (part of) — PBRS is the theoretically safe subclass of reward shaping
- [[Sparse Reward]] (related to) — Can be used to densify sparse rewards without changing optimal policy
- [[Reward Shaping]] (related to) — Distance improvement d(s,g)-d(s',g) = gamma*(-d(s',g)) - (-d(s,g)) is PBRS
