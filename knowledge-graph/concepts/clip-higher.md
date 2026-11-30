---
aliases: ["Asymmetric Clipping"]
tags: [reinforcement-learning, exploration]
type: concept
first_seen: cs329a/06
sources:
  - course: cs329a
    lecture: "06"
    timestamps: ["54:10", "54:34", "54:52"]
---
# Clip-Higher

Making PPO's clipping range asymmetric so the upper bound is higher than the lower. Symmetric clipping limits how much low-probability tokens can grow and collapses exploration. The asymmetric version improved accuracy and kept entropy stable.

## Key Points from Sources

- **cs329a Lecture 06**

## Related Concepts

- [[Clipped Surrogate Objective]] (related to) — Modifies the standard PPO clipped objective
- [[Entropy Collapse]] (prerequisite for) — Prevents entropy collapse by preserving exploration
- [[DAPO]] (component of) — One of the four DAPO techniques
