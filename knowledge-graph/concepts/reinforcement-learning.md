---
aliases: ["RL", "policy optimization", "reward-based learning", "policy improvement", "optimal policy search"]
tags: [algorithm, decision-making, model-free, model-based, policy-optimization, reinforcement-learning, machine-learning]
type: concept
first_seen: cs4756/01
sources:
  - course: cs4756
    lecture: "01"
    timestamps: []
  - course: scientific-computing
    lecture: "100"
    timestamps: ["00:09", "03:02"]
  - course: scientific-computing
    lecture: "98"
    timestamps: ["00:24", "00:58"]
---
# Reinforcement Learning

A family of ML approaches where an agent learns a policy by interacting with an environment, receiving reward signals, and optimizing cumulative return. In robot learning, RL spans model-free methods (policy gradients, actor-critic, Q-functions) and model-based methods (model predictive control, dynamics learning). The standard RL loop: environment provides state s_t and reward r_t; robot outputs action a_t. Powerful for discovering non-obvious solutions but requires many interactions and reward specification — both expensive in physical robotics.

## Key Points from Sources

- **cs4756 Lecture 01**
- **scientific-computing Lecture 100**
- **scientific-computing Lecture 98**

## Related Concepts

- [[Robot Learning]] (part of) — RL is one of the primary ML technique families in robot learning
- [[Imitation Learning]] (contrasts with) — RL uses reward signals and exploration; IL uses demonstrations
- [[Markov Decision Process]] (prerequisite for) — MDP is the mathematical framework that formalizes RL problems
- [[Model Predictive Control]] (related to) — MPC is a model-based approach to the same sequential decision making problem RL addresses
- [[Policy]] (related to) — Takes a policy and searches for a better-performing policy.
- [[Expected Return]] (related to) — The quantity that policy optimization seeks to maximize.
- [[Agent]] (composes) — RL centers on an agent that learns to act intelligently.
- [[Reward Hypothesis]] (related to) — RL is framed fundamentally around maximizing cumulative reward.
