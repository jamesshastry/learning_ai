---
aliases: ["hierarchical behavior cloning"]
tags: [hierarchy, imitation-learning, robotics]
type: concept
first_seen: cs224r/15
sources:
  - course: cs224r
    lecture: "15"
    timestamps: ["46:37", "48:51", "54:06"]
---
# Hierarchical Imitation Learning

Training both levels with imitation on long demonstrations, for example demos segmented into pieces with language labels. The high level predicts the label from observations, and the low level maps (label, observation) to actions. Compared with a flat policy, hierarchy gave better task progress and instruction following on long tasks.

## Key Points from Sources

- **cs224r Lecture 15**

## Related Concepts

- [[Imitation Learning]] (example of) — IL applied at both levels
- [[High-Level DAgger]] (enables) — Allows corrections in subgoal space
