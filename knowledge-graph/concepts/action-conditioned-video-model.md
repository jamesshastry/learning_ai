---
aliases: ["action-conditioned video generation model"]
tags: [world-models, robotics]
type: concept
first_seen: cs224r/18
sources:
  - course: cs224r
    lecture: "18"
    timestamps: ["11:14", "12:00", "12:57"]
---
# Action-Conditioned Video Model

A video generation model that takes the current image and future actions and predicts future video. When trained on demos and one policy's rollouts, new-policy actions are out of distribution and the model tends to predict successful-looking video regardless, since it saw few mistakes. Small physical inaccuracies can also break downstream performance.

## Key Points from Sources

- **cs224r Lecture 18**

## Related Concepts

- [[World Model]] (example of) — A learned video-based world model
- [[Distribution Shift]] (related to) — New policy's actions lie outside the training distribution
