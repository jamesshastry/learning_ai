---
aliases: ["decomposed reward", "sequential sub-rewards"]
tags: [reward, multi-stage, manipulation, robotics]
type: concept
first_seen: cs4756/13
sources:
  - course: cs4756
    lecture: "13"
    timestamps: []
---
# Multi-Stage Reward

A reward function for complex tasks decomposed into sequential stages, each with its own sub-reward. Example from Meta-World: total_reward = reachRew + pickRew + placeRew, where each stage activates only after the previous is satisfied. Enables credit assignment in long-horizon tasks.

## Key Points from Sources

- **cs4756 Lecture 13**

## Related Concepts

- [[Reward Shaping]] (part of) — Multi-stage reward is a structured form of reward shaping
- [[Sparse Reward]] (contrasts with) — Multi-stage provides intermediate signals unlike purely sparse rewards
