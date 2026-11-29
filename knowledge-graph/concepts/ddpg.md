---
aliases: ["Deep Deterministic Policy Gradient", "deterministic actor-critic"]
tags: [off-policy, actor-critic, continuous-actions, deterministic-policy, algorithm, model-free]
type: concept
first_seen: cs4756/10
sources:
  - course: cs4756
    lecture: "10"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
---
# DDPG

An off-policy actor-critic algorithm for continuous action spaces. Maintains a deterministic actor π_θ(s) and a critic Q_φ(s,a). The actor is trained to maximize the critic via backpropagation through the differentiable Q-function: the policy gradient is ∇_θ Q_φ(s, π_θ(s)). The critic is trained with double Q-learning style targets using target actor and target critic networks. Conceptually, DDPG approximates Q-learning's argmax with a learned deterministic policy. Requires explicit exploration noise (e.g., Gaussian or Ornstein-Uhlenbeck noise) during data collection.

## Key Points from Sources

- **cs4756 Lecture 10**
- **cs4756 Lecture 20**

## Related Concepts

- [[Target Network]] (uses) — Maintains target actor and target critic updated by polyak averaging
- [[Soft Actor-Critic]] (predecessor of) — SAC replaces DDPG's deterministic policy with a stochastic entropy-regularized one
- [[Double Q-Learning]] (builds on) — DDPG uses target networks in the same spirit as Double Q-learning
- [[Deep Q-Network]] (related to) — DDPG replaces the max over actions in Q-learning with a differentiable deterministic actor
- [[Actor-Critic]] (example of) — DDPG is a deterministic instance of the actor-critic family
- [[Target Network]] (composes) — DDPG maintains Polyak-averaged target networks for both actor and critic
