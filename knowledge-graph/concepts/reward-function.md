---
aliases: ["reward signal", "R", "reward", "Reward", "Reward Function"]
tags: [reinforcement-learning, reward, mdp, reward-shaping, sparse-reward, dense-reward, fundamentals]
type: concept
first_seen: cs224r/01
sources:
  - course: cs224r
    lecture: "01"
    timestamps: ["19:23", "24:36", "29:44"]
  - course: cs4756
    lecture: "03"
    timestamps: []
  - course: mit-6s191
    lecture: "05"
    timestamps: ["08:22", "08:28"]
---
# Reward Function

A function r(s, a) that scores how good a state-action pair is and defines the task, for example 1 when the towel is on the hook, or a thumbs up or down from a user. Usually modeled as deterministic and often depends on state only, but can penalize actions, such as torque. Sparse rewards give little learning signal.

## Key Points from Sources

- **cs224r Lecture 01**
- **cs4756 Lecture 03**
- **mit-6s191 Lecture 05**

## Related Concepts

- [[Sparse Reward]] (related to) — Success-only rewards need exploration help
- [[Expected Return]] (component of) — Summed in the objective
- [[Markov Decision Process]] (part of) — R is one of the four components of an MDP tuple.
- [[Discounted Return]] (enables) — The return is the cumulative (possibly discounted) sum of rewards.
- [[Reward Shaping]] (related to) — Reward shaping is the practice of manually designing dense reward functions for robot tasks.
- [[Q-Function]] (component of) — Q-values are expectations over cumulative reward signals.
