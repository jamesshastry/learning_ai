---
aliases: ["goal-conditioned RL", "goal-conditioned policy", "GCRL", "goal-conditioned MDP", "GCMDP", "goal-reaching policy"]
tags: [algorithm, frontiers, generalization, goal-conditioned, multi-task, robot-learning, multi-task-learning, policy, reinforcement-learning, hierarchical-rl]
type: concept
first_seen: cs4756/01
sources:
  - course: cs4756
    lecture: "01"
    timestamps: []
  - course: cs4756
    lecture: "03"
    timestamps: []
  - course: cs4756
    lecture: "23"
    timestamps: []
  - course: cs4756
    lecture: "23"
    timestamps: []
  - course: cs4756
    lecture: "26"
    timestamps: []
---
# Goal-Conditioned Reinforcement Learning

A learning paradigm where policies are conditioned on a goal specification, enabling a single policy to pursue different goals at test time. Goals can be specified as desired states, images, or natural language descriptions. Directly addresses instruction-level generalization (one of the three open-world generalization levels) and is a key frontier topic in the course.

## Key Points from Sources

- **cs4756 Lecture 01**
- **cs4756 Lecture 03**
- **cs4756 Lecture 23**
- **cs4756 Lecture 23**
- **cs4756 Lecture 26**

## Related Concepts

- [[Open-World Generalization Levels]] (related to) — Goal conditioning is the primary technique for achieving instruction-level generalization
- [[Multi-Task Learning]] (related to) — Goal-conditioned learning and multi-task learning are closely related paradigms for task-level generalization
- [[Contextual Markov Decision Process]] (part of) — Goal-conditioned MDPs are a special case of Contextual MDPs where context is a goal.
- [[Reward Function]] (related to) — The reward function is conditioned on the goal, e.g., sparse binary reward for reaching g_t.
- [[Policy]] (related to) — Goal-conditioned policies pi(a | s, g) must generalize across the goal space C.
- [[Task-Conditioned Policy]] (type of)
- [[Goal-Conditioned Behavior Cloning]] (trained by)
- [[Goal-Conditioned Reinforcement Learning]] (trained by)
- [[Hindsight Experience Replay]] (augmented by)
- [[Reinforcement Learning]] (type of)
- [[Goal-Conditioned Policy]] (trains)
- [[Universal Value Function Approximators]] (uses)
- [[goal_conditioned_planning]] (related to)
- [[hierarchical_decision_making]] (related to)
