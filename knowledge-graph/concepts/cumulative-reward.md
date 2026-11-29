---
aliases: ["cumulative reward", "G", "discounted return", "cumulative reward function", "G(t)"]
tags: [return, reward, discounting, objective, reinforcement-learning, cumulative-reward]
type: concept
first_seen: cs4756/03
sources:
  - course: cs4756
    lecture: "03"
    timestamps: []
  - course: scientific-computing
    lecture: "98"
    timestamps: ["05:19", "06:00"]
---
# Cumulative Reward

The total cumulative reward collected along a trajectory. Two forms: (1) Finite-horizon undiscounted: G = sum_{t=0}^{T-1} r_t. (2) Infinite-horizon discounted: G = sum_{t>=0} gamma^t * r_t. The expected return under policy pi is J(pi) = E_{tau ~ p_pi}[G]. This is the quantity optimized in reinforcement learning.

## Key Points from Sources

- **cs4756 Lecture 03**
- **scientific-computing Lecture 98**

## Related Concepts

- [[Reward Structure]] (part of) — The return accumulates per-step rewards from the reward function.
- [[Discount Factor]] (related to) — The discount factor gamma weights future rewards in the infinite-horizon return.
- [[Optimal Policy]] (prerequisite for) — The optimal policy is defined as argmax over policies of expected return J(pi).
- [[Discount Factor]] (composes) — Future terms are weighted by the discount factor gamma.
- [[Value Function]] (prerequisite for) — The value function is the expectation of cumulative reward.
