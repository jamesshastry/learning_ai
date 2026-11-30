---
aliases: ["Pseudo-Count Exploration"]
tags: [deep-rl, exploration]
type: concept
first_seen: cs234/13
sources:
  - course: cs234
    lecture: "13"
    timestamps: ["01:03:27", "01:04:10"]
---
# Count-Based Exploration

Extends MBIE-EB-style bonuses to large state spaces by using pseudo-counts or visit-density estimates instead of exact counts (Bellemare et al. 2016 and follow-ups). The bonus is added to the Q-learning target. A wrinkle is that bonuses stored in a replay buffer can become outdated.

## Key Points from Sources

- **cs234 Lecture 13**

## Related Concepts

- [[Exploration Bonus]] (uses) — Bonus from pseudo-counts
- [[Exploration in Deep RL]] (example of) — Optimistic deep exploration
- [[Montezuma's Revenge]] (related to) — Showcase result
