---
aliases: ["FBRL", "forward-backward RL", "Leave No Trace"]
tags: [reinforcement-learning, robotics, reset-free]
type: concept
first_seen: cs224r/16
sources:
  - course: cs224r
    lecture: "16"
    timestamps: ["22:56", "25:00", "27:33"]
---
# Forward-Backward Reinforcement Learning

Learns a forward policy that does the task with reward r_f and a backward policy that returns to the initial state distribution with reward r_b, alternating H-step rollouts without resets. At test time the backward policy is discarded and the forward policy is deployed. It is simple, though the backward policy is ultimately unused.

## Key Points from Sources

- **cs224r Lecture 16**

## Related Concepts

- [[Matching Expert Distributions for Autonomous Learning]] (prerequisite for) — MEDAL modifies the backward reward of FBRL
- [[Reset-Free Reinforcement Learning]] (example of) — Basic reset-free algorithm
