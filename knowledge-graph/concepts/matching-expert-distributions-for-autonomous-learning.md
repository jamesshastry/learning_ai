---
aliases: ["MEDAL"]
tags: [reinforcement-learning, robotics, imitation-learning]
type: concept
first_seen: cs224r/16
sources:
  - course: cs224r
    lecture: "16"
    timestamps: ["28:11", "31:40", "34:49"]
---
# Matching Expert Distributions for Autonomous Learning

A forward-backward method that, given a few demonstrations, trains a discriminator to separate demo states from policy states and uses it as the backward reward. The backward policy therefore returns to the expert state distribution, not just the start state, which prevents drift and distribution collapse and gives the forward policy diverse starting states. The reward is a state distribution matching objective.

## Key Points from Sources

- **cs224r Lecture 16**

## Related Concepts

- [[Forward-Backward Reinforcement Learning]] (uses) — Same loop with a learned backward reward
- [[Imitation Learning]] (uses) — Needs a small set of demonstrations
