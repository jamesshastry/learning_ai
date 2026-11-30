---
aliases: ["MBIE-EB"]
tags: [exploration, model-based, pac]
type: concept
first_seen: cs234/13
sources:
  - course: cs234
    lecture: "13"
    timestamps: ["09:45", "14:55"]
---
# Model-Based Interval Estimation with Exploration Bonus

A tabular model-based optimistic algorithm. It estimates reward and dynamics from counts, then runs Bellman backups with an added bonus of beta over the square root of the visit count, so rarely tried state-action pairs look very valuable. Repeated backups propagate that optimism to predecessor states and drive coverage of the MDP.

## Key Points from Sources

- **cs234 Lecture 13**

## Related Concepts

- [[Optimism Under Uncertainty]] (example of) — Upper confidence bound on Q built into the backup
- [[Probably Approximately Correct RL]] (related to) — MBIE-EB is a PAC algorithm
- [[Exploration Bonus]] (uses) — Bonus is beta over square root of the count
- [[Simulation Lemma]] (uses) — Used in the PAC proof
