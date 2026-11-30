---
aliases: ["meta-RL as a partially observed MDP", "experience-as-task-identifier view"]
tags: [meta-learning, pomdp]
type: concept
first_seen: cs224r/13
sources:
  - course: cs224r
    lecture: "13"
    timestamps: ["44:41", "47:14", "48:44"]
---
# Meta-RL as POMDP

Because the task identifier is not in the state, meta-RL has no aggregate MDP. It can only be a POMDP whose hidden state is (observation, task identifier). Inferring the task from experience is a way to solve it, so the agent explores to infer the task and then performs it.

## Key Points from Sources

- **cs224r Lecture 13**

## Related Concepts

- [[Partially Observable Markov Decision Process]] (example of) — A special case where only the task is hidden
- [[Multi-Task Learning]] (contrasts with) — Multi-task RL with z in the state does form an aggregated MDP
- [[Goal-Conditioned Reinforcement Learning]] (related to) — Meta-RL generalizes goal-conditioning from 0-shot to k-shot
