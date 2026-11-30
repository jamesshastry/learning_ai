---
aliases: ["cumulative reward function", "G(t)"]
tags: [reinforcement-learning, cumulative-reward]
type: concept
first_seen: scientific-computing/98
sources:
  - course: scientific-computing
    lecture: "98"
    timestamps: ["05:19", "06:00"]
---
# Cumulative Reward

The total accumulation of rewards from the current time forward (t+1, t+2, ...) that the agent seeks to maximize, rather than only the immediate next-step reward.

## Key Points from Sources

- **scientific-computing Lecture 98**

## Related Concepts

- [[Discount Factor]] (composes) — Future terms are weighted by the discount factor gamma.
- [[Value Function]] (prerequisite for) — The value function is the expectation of cumulative reward.
