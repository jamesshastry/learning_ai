---
aliases: ["learned recovery policy"]
tags: [safety, robotics, reinforcement-learning]
type: concept
first_seen: cs224r/16
sources:
  - course: cs224r
    lecture: "16"
    timestamps: ["58:09", "01:03:13"]
---
# Recovery Policy

A learned policy that brings the agent back to familiar or less risky states, for example when it is stuck or in a high-risk state. It underlies single-life RL's guidance toward familiar states and work on safety. Learning risk requires examples of failures, so controller constraints are also used.

## Key Points from Sources

- **cs224r Lecture 16**

## Related Concepts

- [[Single-Life Reinforcement Learning]] (component of) — Guiding toward familiar states is one idea used there
