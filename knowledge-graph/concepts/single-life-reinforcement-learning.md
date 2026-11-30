---
aliases: ["SLRL", "single-life RL"]
tags: [reinforcement-learning, robotics, adaptation]
type: concept
first_seen: cs224r/16
sources:
  - course: cs224r
    lecture: "16"
    timestamps: ["55:31", "56:35", "58:09"]
---
# Single-Life Reinforcement Learning

Given prior data from training environments, the agent has one life to autonomously complete a task in a novel out-of-distribution scenario by fine-tuning with RL within a single test-time episode and with no resets. Naive test-time fine-tuning gets stuck in unrecoverable states. Steering toward familiar states and adapting in a pre-trained skill space help.

## Key Points from Sources

- **cs224r Lecture 16**

## Related Concepts

- [[Adaptation in Skill Space]] (uses) — High-level adaptation idea
- [[Reset-Free Reinforcement Learning]] (contrasts with) — Adapts at test time in one episode rather than practicing before deployment
