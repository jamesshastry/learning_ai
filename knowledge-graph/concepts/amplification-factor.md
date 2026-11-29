---
aliases: ["cumulative reward", "G", "discounted return", "return", "return value", "output", "growth factor", "cumulative reward function", "G(t)"]
tags: [return, reward, discounting, objective, input-output, return-values, von-neumann-analysis, stability, reinforcement-learning, cumulative-reward]
type: concept
first_seen: cs4756/03
sources:
  - course: cs4756
    lecture: "03"
    timestamps: []
  - course: scientific-computing
    lecture: "05"
    timestamps: ["02:08", "04:12"]
  - course: scientific-computing
    lecture: "51"
    timestamps: ["02:24", "02:44"]
  - course: scientific-computing
    lecture: "98"
    timestamps: ["05:19", "06:00"]
---
# Amplification Factor

The total cumulative reward collected along a trajectory. Two forms: (1) Finite-horizon undiscounted: G = sum_{t=0}^{T-1} r_t. (2) Infinite-horizon discounted: G = sum_{t>=0} gamma^t * r_t. The expected return under policy pi is J(pi) = E_{tau ~ p_pi}[G]. This is the quantity optimized in reinforcement learning.

## Key Points from Sources

- **cs4756 Lecture 03**
- **scientific-computing Lecture 05**
- **scientific-computing Lecture 51**
- **scientific-computing Lecture 98**

## Related Concepts

- [[Reward Function]] (part of) — The return accumulates per-step rewards from the reward function.
- [[Discount Factor]] (related to) — The discount factor gamma weights future rewards in the infinite-horizon return.
- [[Optimal Policy]] (prerequisite for) — The optimal policy is defined as argmax over policies of expected return J(pi).
- [[Function Definition (def)]] (part of) — The return statement lives inside the function body.
- [[von Neumann Analysis]] (part of) — G is the quantity computed and evaluated by von Neumann analysis.
- [[Discount Factor]] (composes) — Future terms are weighted by the discount factor gamma.
- [[Value Function]] (prerequisite for) — The value function is the expectation of cumulative reward.
