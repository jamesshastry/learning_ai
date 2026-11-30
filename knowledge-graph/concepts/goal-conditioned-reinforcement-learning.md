---
aliases: ["goal-conditioned RL", "GCRL", "goal-conditioned policy", "goal-conditioned MDP", "GCMDP", "Goal-Conditioned Learning"]
tags: [reinforcement-learning, goal-conditioned, algorithm, frontiers, generalization, multi-task, robot-learning]
type: concept
first_seen: cs224r/12
sources:
  - course: cs224r
    lecture: "12"
    timestamps: ["41:46", "42:03", "01:10:00"]
  - course: cs4756
    lecture: "01"
    timestamps: []
  - course: cs4756
    lecture: "03"
    timestamps: []
  - course: cs4756
    lecture: "23"
    timestamps: []
---
# Goal-Conditioned Reinforcement Learning

A learning paradigm where policies are conditioned on a goal specification, enabling a single policy to pursue different goals at test time. Goals can be specified as desired states, images, or natural language descriptions. Directly addresses instruction-level generalization (one of the three open-world generalization levels) and is a key frontier topic in the course.

## Key Points from Sources

- **cs224r Lecture 12**
- **cs4756 Lecture 01**
- **cs4756 Lecture 03**
- **cs4756 Lecture 23**

## Related Concepts

- [[Hindsight Experience Replay]] (uses) — Relabeling with achieved states
- [[Task Conditioning]] (uses) — Special case with goal as identifier
- [[Open-World Generalization Levels]] (related to) — Goal conditioning is the primary technique for achieving instruction-level generalization
- [[Multi-Task Learning]] (related to) — Goal-conditioned learning and multi-task learning are closely related paradigms for task-level generalization
- [[Contextual Markov Decision Process]] (part of) — Goal-conditioned MDPs are a special case of Contextual MDPs where context is a goal.
- [[Reward Function]] (related to) — The reward function is conditioned on the goal, e.g., sparse binary reward for reaching g_t.
- [[Policy]] (related to) — Goal-conditioned policies pi(a | s, g) must generalize across the goal space C.
- [[Reinforcement Learning]] (type of)
- [[Goal-Conditioned Policy]] (trains)
- [[Hindsight Experience Replay]] (augmented by)
- [[Universal Value Function Approximators]] (uses)
