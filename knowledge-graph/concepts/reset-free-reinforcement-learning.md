---
aliases: ["non-episodic reinforcement learning", "non-episodic RL"]
tags: [reinforcement-learning, robotics]
type: concept
first_seen: cs224r/16
sources:
  - course: cs224r
    lecture: "16"
    timestamps: ["21:28", "38:28"]
---
# Reset-Free Reinforcement Learning

Training as one long learning process with no environment resets, so the agent continues from wherever it ended up. It contrasts with the episodic setting of try, reset, try again. Without special design it suffers from drift and state distribution collapse.

## Key Points from Sources

- **cs224r Lecture 16**

## Related Concepts

- [[State Distribution Collapse]] (related to) — A failure mode of naive reset-free training
- [[Forward-Backward Reinforcement Learning]] (enables) — FBRL is a basic algorithm for this setting
