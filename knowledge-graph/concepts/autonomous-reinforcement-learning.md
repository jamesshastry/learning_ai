---
aliases: ["autonomous RL"]
tags: [reinforcement-learning, robotics, autonomy]
type: concept
first_seen: cs224r/16
sources:
  - course: cs224r
    lecture: "16"
    timestamps: ["00:50", "08:56", "16:09"]
---
# Autonomous Reinforcement Learning

An RL setting in which the environment is initialized once and the agent then interacts and learns with no resets, or only very infrequent ones. It removes the human who otherwise has to restore the initial state distribution between trials on a physical robot. It can be evaluated by lifetime reward or by the quality of the final deployed policy.

## Key Points from Sources

- **cs224r Lecture 16**

## Related Concepts

- [[Reset-Free Reinforcement Learning]] (related to) — Reset-free training is the mechanism used to achieve autonomy
- [[Reinforcement Learning]] (related to) — Removes the episodic reset assumption of standard RL
