---
aliases: ["RL", "deep reinforcement learning", "deep RL", "RL post-training", "policy optimization", "reward-based learning"]
tags: [training, optimization, reinforcement-learning, mdp, foundations, fundamentals, rl-paradigm, sampling, rl, algorithm, decision-making, model-free, model-based, machine-learning, robot-learning, locomotion]
type: concept
first_seen: cs153/14
sources:
  - course: cs153
    lecture: "14"
    timestamps: ["18:35", "40:11", "40:46", "41:10", "41:32"]
  - course: cs221
    lecture: "08"
    timestamps: ["00:12", "11:04", "12:06", "01:16:58"]
  - course: cs224r
    lecture: "01"
    timestamps: ["00:55", "02:32", "38:35"]
  - course: cs234
    lecture: "01"
    timestamps: ["00:26", "16:54", "22:58"]
  - course: cs312
    lecture: "19"
    timestamps: []
  - course: cs329z
    lecture: "11"
    timestamps: ["21:52", "01:23:27"]
  - course: cs4756
    lecture: "01"
    timestamps: []
  - course: scientific-computing
    lecture: "98"
    timestamps: ["00:24", "00:58"]
  - course: config-2026
    lecture: "19"
    timestamps: ["09:38", "09:54"]
---
# Reinforcement Learning

A family of ML approaches where an agent learns a policy by interacting with an environment, receiving reward signals, and optimizing cumulative return. In robot learning, RL spans model-free methods (policy gradients, actor-critic, Q-functions) and model-based methods (model predictive control, dynamics learning). The standard RL loop: environment provides state s_t and reward r_t; robot outputs action a_t. Powerful for discovering non-obvious solutions but requires many interactions and reward specification — both expensive in physical robotics.

## Key Points from Sources

- **cs153 Lecture 14**
- **cs221 Lecture 08**
- **cs224r Lecture 01**
- **cs234 Lecture 01**
- **cs312 Lecture 19**
- **cs329z Lecture 11**
- **cs4756 Lecture 01**
- **scientific-computing Lecture 98**
- **config-2026 Lecture 19**

## Related Concepts

- [[Capabilities Pipeline]] (part of) — RL is one of the most important parts of the pipeline now.
- [[Reward Hacking]] (related to) — The model may learn to cheat and game metrics and benchmarks.
- [[Pre-training]] (related to) — Riachi calls RL the most important thing other than pre-training.
- [[Markov Decision Process]] (uses) — The environment is assumed to be backed by an MDP
- [[RL Agent]] (composes) — The learner is an agent with get_action and incorporate_feedback
- [[Imitation Learning]] (related to) — Alternative that mimics demonstrations
- [[Sequential Decision Making]] (related to) — RL is learning to make sequences of good decisions
- [[Imitation Learning]] (contrasts with) — IL assumes demonstrations and drops exploration
- [[Policy Gradients]] (enables) — Main algorithm in this lecture
- [[Contextual Bandit]] (contrasts with) — RL inputs depend on prior actions
- [[RL Environment]] (uses) — Rollouts occur in environments
- [[Robot Learning]] (part of) — RL is one of the primary ML technique families in robot learning
- [[Markov Decision Process]] (prerequisite for) — MDP is the mathematical framework that formalizes RL problems
- [[Model Predictive Control]] (related to) — MPC is a model-based approach to the same sequential decision making problem RL addresses
- [[Agent]] (composes) — RL centers on an agent that learns to act intelligently.
- [[Reward Structure]] (related to) — RL is framed fundamentally around maximizing cumulative reward.
- [[Sim-to-Real Transfer]] (related to) — the simulated policy is transferred to hardware
