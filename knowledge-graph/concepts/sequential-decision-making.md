---
aliases: ["Sequential Decision Process", "decision making over time"]
tags: [fundamentals, decision-process, sequential-decision-making, planning, robot-learning]
type: concept
first_seen: cs234/01
sources:
  - course: cs234
    lecture: "01"
    timestamps: ["55:54", "56:38", "58:45"]
  - course: cs4756
    lecture: "03"
    timestamps: []
---
# Sequential Decision Making

An agent selects actions over discrete time steps; the world responds with an observation and reward, closing a feedback loop. The goal is to maximize total expected future reward, which often requires balancing immediate and long-term rewards. Examples include web advertising, a robot unloading a dishwasher and blood pressure control.

## Key Points from Sources

- **cs234 Lecture 01**
- **cs4756 Lecture 03**

## Related Concepts

- [[Delayed Consequences]] (related to) — long-term effects of actions
- [[Markov Assumption]] (uses) — state summarizes history
- [[Markov Decision Process]] (prerequisite for) — formalized as an MDP
- [[Markov Decision Process]] (related to) — MDPs are the standard mathematical formalization of sequential decision making.
- [[Trajectory]] (enables) — Sequential decisions produce trajectories of states, actions, and rewards.
