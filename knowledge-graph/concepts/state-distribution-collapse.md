---
aliases: ["replay buffer state collapse"]
tags: [reinforcement-learning, failure-mode]
type: concept
first_seen: cs224r/16
sources:
  - course: cs224r
    lecture: "16"
    timestamps: ["19:36", "21:46"]
---
# State Distribution Collapse

Challenge 2 of non-episodic learning. After reaching the goal the agent stays there, so the replay buffer concentrates around the goal and holds no states along the optimal start-to-goal distribution. The policy then never learns what to do from those states and never becomes a good policy.

## Key Points from Sources

- **cs224r Lecture 16**

## Related Concepts

- [[Reset-Free Reinforcement Learning]] (part of) — One of two challenges of reset-free learning, with exploration drift
- [[Matching Expert Distributions for Autonomous Learning]] (related to) — MEDAL's backward policy counters this collapse
