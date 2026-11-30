---
aliases: ["OOD actions"]
tags: [reinforcement-learning, offline-rl]
type: concept
first_seen: cs224r/07
sources:
  - course: cs224r
    lecture: "07"
    timestamps: ["21:25", "23:31", "25:45"]
---
# Out-of-Distribution Actions

Actions that the dataset does not contain for a given state, such as a U-turn on a highway in driving logs. A Q-function trained only on data is arbitrary there. Which actions are out of distribution is hard to know from samples alone, so methods avoid querying them or penalize their values.

## Key Points from Sources

- **cs224r Lecture 07**

## Related Concepts

- [[Offline Q-Value Overestimation]] (enables) — The policy seeks out OOD actions with spuriously high Q
- [[Implicit Q-Learning]] (contrasts with) — IQL never passes OOD actions to Q
