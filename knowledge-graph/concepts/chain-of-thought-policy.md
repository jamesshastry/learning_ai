---
aliases: ["embodied chain of thought"]
tags: [hierarchy, chain-of-thought]
type: concept
first_seen: cs224r/15
sources:
  - course: cs224r
    lecture: "15"
    timestamps: ["16:41", "17:37", "59:28"]
---
# Chain-of-Thought Policy

A single policy that first predicts a subgoal (subtask, goal image, bounding box or waypoints) and then the action, instead of using separate high- and low-level policies. It keeps the intermediate supervision benefits but runs everything at full frequency, so it loses the compute savings. Its empirical comparison with hierarchy is open.

## Key Points from Sources

- **cs224r Lecture 15**

## Related Concepts

- [[hierarchical_reinforcement_learning]] (contrasts with) — One combined policy instead of two
