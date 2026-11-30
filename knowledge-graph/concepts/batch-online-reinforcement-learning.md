---
aliases: ["batch online RL"]
tags: [scaling, open-problems]
type: concept
first_seen: cs224r/18
sources:
  - course: cs224r
    lecture: "18"
    timestamps: ["17:03", "17:54", "18:22"]
---
# Batch Online Reinforcement Learning

A setting where a large batch of data is collected with one policy (over days, for example), then the policy is updated on all of it, and the process repeats, possibly asynchronously. It is practical for fleets of cars or robots and for human-facing systems, and it raises different algorithmic considerations such as needing diverse actions in each batch.

## Key Points from Sources

- **cs224r Lecture 18**

## Related Concepts

- [[On-Policy vs Off-Policy]] (related to) — Sits between offline and fully online data collection
- [[Diffusion Policy]] (uses) — Dong et al. found expressive policies important here
