---
aliases: []
tags: [reinforcement-learning, offline-rl, failure-mode]
type: concept
first_seen: cs224r/07
sources:
  - course: cs224r
    lecture: "07"
    timestamps: ["20:00", "24:29", "26:38"]
---
# Offline Q-Value Overestimation

When off-policy actor-critic is run on a static dataset, the Q-function is unreliable on OOD actions, the policy update seeks out the over-optimistic ones, and bootstrapped targets reinforce them. After the update the Q-values become substantially overestimated. Nothing in the data can correct this, which is why mitigating it is the core goal of offline RL methods.

## Key Points from Sources

- **cs224r Lecture 07**

## Related Concepts

- [[Overestimation Bias]] (related to) — The offline version of the Q-learning overestimation problem
- [[Conservative Q-Learning]] (prerequisite for) — CQL penalizes large Q-values directly
- [[Implicit Q-Learning]] (prerequisite for) — IQL avoids OOD queries entirely
