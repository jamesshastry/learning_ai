---
aliases: ["Return", "cumulative reward", "G", "discounted return"]
tags: [value, return, reward, discounting, objective]
type: concept
first_seen: cs234/01
sources:
  - course: cs234
    lecture: "01"
    timestamps: ["01:17:21", "01:17:32"]
  - course: cs4756
    lecture: "03"
    timestamps: []
---
# Discounted Return

The total cumulative reward collected along a trajectory. Two forms: (1) Finite-horizon undiscounted: G = sum_{t=0}^{T-1} r_t. (2) Infinite-horizon discounted: G = sum_{t>=0} gamma^t * r_t. The expected return under policy pi is J(pi) = E_{tau ~ p_pi}[G]. This is the quantity optimized in reinforcement learning.

## Key Points from Sources

- **cs234 Lecture 01**
- **cs4756 Lecture 03**

## Related Concepts

- [[Discount Factor]] (uses) — weights later rewards by $\gamma^k$
- [[Value Function]] (prerequisite for) — value is expected return
- [[Reward Function]] (part of) — The return accumulates per-step rewards from the reward function.
- [[Discount Factor]] (related to) — The discount factor gamma weights future rewards in the infinite-horizon return.
- [[Optimal Policy]] (prerequisite for) — The optimal policy is defined as argmax over policies of expected return J(pi).
