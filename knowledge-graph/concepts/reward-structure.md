---
aliases: ["reward structures", "reward structure", "R(t)", "Reward Hypothesis"]
tags: [reward, hyperparameters, reinforcement-learning, reward-hypothesis]
type: concept
first_seen: scientific-computing/100
sources:
  - course: scientific-computing
    lecture: "100"
    timestamps: ["03:43", "03:57"]
  - course: scientific-computing
    lecture: "98"
    timestamps: ["03:34", "04:12"]
  - course: scientific-computing
    lecture: "99"
    timestamps: ["03:35", "03:50"]
---
# Reward Structure

The assignment of point values to move outcomes — such as a large winning move (about 1000 points), a losing move (minus two), and efficient moves — that shapes what policy the agent learns.

## Key Points from Sources

- **scientific-computing Lecture 100**
- **scientific-computing Lecture 98**
- **scientific-computing Lecture 99**

## Related Concepts

- [[Expected Return]] (composes) — Individual move rewards accumulate into the return being maximized.
- [[Discount Factor]] (related to) — Tuned together as hyperparameters to enable winning behavior.
- [[Cumulative Reward]] (prerequisite for) — Motivates optimizing the accumulation of rewards over time.
- [[Value Function]] (part of) — Immediate reward is the first term in the value function recursion.
