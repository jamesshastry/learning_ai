---
aliases: ["exploration strategy", "epsilon-greedy", "noise-based exploration", "entropy exploration"]
tags: [reinforcement-learning, exploration, llm, robotics, fundamentals]
type: concept
first_seen: cs224r/14
sources:
  - course: cs224r
    lecture: "14"
    timestamps: ["32:13", "33:57", "34:49"]
  - course: cs4756
    lecture: "10"
    timestamps: []
---
# Exploration in Deep RL

Strategies for ensuring an RL agent tries sufficiently diverse actions to discover good policies. Key approaches covered in lecture: (1) Epsilon-greedy / Softmax — for discrete Q-learning, randomly select non-greedy actions with probability ε; (2) Noise-based — for DDPG, add Gaussian or Ornstein-Uhlenbeck noise to deterministic actions during collection; (3) Implicit — stochastic policies (Actor-Critic, PPO) explore via their action distribution variance; (4) Entropy Maximization — SAC explicitly rewards the policy for maintaining high entropy, making exploration a first-class objective rather than an add-on.

## Key Points from Sources

- **cs224r Lecture 14**
- **cs4756 Lecture 10**

## Related Concepts

- [[Sparse Reward]] (related to) — Sparse rewards are what make from-scratch exploration intractable
- [[Reward Shaping]] (uses) — Shaped rewards guide exploration where feasible
- [[Entropy-Regularized RL]] (related to) — Entropy maximization is the principled exploration mechanism in SAC
- [[DDPG]] (related to) — DDPG requires external noise injection because its policy is deterministic
