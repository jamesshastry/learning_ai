---
aliases: ["bootstrapping", "Bootstrapping Value Estimates"]
tags: [mdp, recurrence, reinforcement-learning, temporal-difference, targets]
type: concept
first_seen: cs221/07
sources:
  - course: cs221
    lecture: "07"
    timestamps: ["52:00", "1:08:51"]
  - course: cs221
    lecture: "08"
    timestamps: ["06:57", "01:07:05", "01:08:03"]
  - course: cs221
    lecture: "09"
    timestamps: ["11:30", "11:36"]
  - course: cs221
    lecture: "11"
    timestamps: ["04:34", "23:59"]
---
# Bootstrapping in RL

Starting from a set of values, apply a recurrence to produce a new set, then feed those back in and repeat. After k steps the values represent following the policy for k steps and then terminating. It recurs across reinforcement learning algorithms.

## Key Points from Sources

- **cs221 Lecture 07**
- **cs221 Lecture 08**
- **cs221 Lecture 09**
- **cs221 Lecture 11**

## Related Concepts

- [[Policy Evaluation]] (component of) — The core loop of the algorithm
- [[Value Iteration]] (component of) — Same loop with a max over actions
- [[SARSA]] (component of) — The core trick of SARSA and Q-learning
- [[Model-Free Monte Carlo]] (contrasts with) — Monte Carlo waits for the full utility
- [[Actor-Critic]] (enables) — bootstrapped critic reduces variance at the cost of bias
- [[Temporal Difference Learning]] (component of) — Defines the TD target
