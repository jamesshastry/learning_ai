---
aliases: ["Meta-RL", "meta RL", "meta-RL"]
tags: [reinforcement-learning, meta-learning, meta-rl, exploration]
type: concept
first_seen: cs224r/13
sources:
  - course: cs224r
    lecture: "13"
    timestamps: ["02:42", "17:17", "18:18"]
  - course: cs224r
    lecture: "14"
    timestamps: ["36:56", "37:03", "01:08:54"]
  - course: cs234
    lecture: "13"
    timestamps: ["08:16", "01:05:52"]
---
# Meta-Reinforcement Learning

Meta-learning applied to RL: given experience on a set of training MDPs, learn to quickly solve a new MDP from a small amount of experience (a few episodes or timesteps). Unlike supervised few-shot learning, the agent must also explore to collect that experience, so it faces an exploration-exploitation trade-off during adaptation. The test MDP is assumed to come from the same task distribution.

## Key Points from Sources

- **cs224r Lecture 13**
- **cs224r Lecture 14**
- **cs234 Lecture 13**

## Related Concepts

- [[Multi-Task Learning]] (contrasts with) — Multi-task transfers zero-shot via a descriptor, meta-RL explicitly trains for few-shot adaptation
- [[Few-Shot Adaptation]] (uses) — The goal at meta-test time
- [[Exploration vs Exploitation]] (related to) — Unique challenge compared with supervised meta-learning
- [[DREAM]] (prerequisite for) — DREAM is a meta-exploration method
- [[Exploration vs Exploitation]] (uses) — Memory lets the agent explore then exploit within a task
- [[Decision-Pretrained Transformer]] (related to) — A meta-RL method
