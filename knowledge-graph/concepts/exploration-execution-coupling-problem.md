---
aliases: ["coupling problem", "chicken-and-egg problem in meta-RL"]
tags: [exploration, meta-learning, meta-rl]
type: concept
first_seen: cs224r/13
sources:
  - course: cs224r
    lecture: "13"
    timestamps: ["01:00:26", "01:01:07", "01:01:22"]
  - course: cs224r
    lecture: "14"
    timestamps: ["37:21", "37:42"]
---
# Exploration-Execution Coupling Problem

In end-to-end meta-RL, exploration episodes only earn reward if the agent also exploits what it found, and exploitation can only succeed after good exploration. In the hallway and kitchen examples neither behavior can be learned alone, leading to poor local optima and poor sample efficiency, especially when exploration is hard.

## Key Points from Sources

- **cs224r Lecture 13**
- **cs224r Lecture 14**

## Related Concepts

- [[Exploration vs Exploitation]] (related to) — The difficulty of learning both jointly
- [[Black-Box Meta-RL]] (related to) — End-to-end optimization is where the problem arises
- [[Posterior Sampling]] (contrasts with) — Alternative exploration strategies that sidestep the coupling
- [[DREAM]] (contrasts with) — DREAM removes the coupling by decoupling the objectives
- [[Meta-Reinforcement Learning]] (part of) — A difficulty of black-box meta-RL
