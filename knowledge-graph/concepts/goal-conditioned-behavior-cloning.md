---
aliases: ["GCBC"]
tags: [goal-conditioned, behavior-cloning, imitation-learning]
type: concept
first_seen: cs4756/23
sources:
  - course: cs4756
    lecture: "23"
    timestamps: []
---
# Goal-Conditioned Behavior Cloning

Trains a goal-conditioned policy pi_theta(a_t | s_t, g) by maximizing log-likelihood: theta* = argmax_theta E_{(g,s,a)}[log pi_theta(a | s, g)]. Training data consists of M trajectories each labeled with a goal. Benefits greatly from HER relabeling which turns any trajectory into a success.


## Key Points from Sources

- **cs4756 Lecture 23**

## Related Concepts

- [[Imitation Learning]] (type of)
- [[Goal-Conditioned Reinforcement Learning]] (trains)
- [[Hindsight Experience Replay]] (augmented by)
