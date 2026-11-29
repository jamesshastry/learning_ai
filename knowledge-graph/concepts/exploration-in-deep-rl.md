---
aliases: ["Behavior Policy", "Exploration Strategy", "exploration strategy", "epsilon-greedy", "noise-based exploration", "entropy exploration"]
tags: [reinforcement-learning, exploration, fundamentals]
type: concept
first_seen: cs4756/07
sources:
  - course: cs4756
    lecture: "07"
    timestamps: []
  - course: cs4756
    lecture: "10"
    timestamps: []
---
# Exploration in Deep RL

Strategies for ensuring an RL agent tries sufficiently diverse actions to discover good policies. Key approaches covered in lecture: (1) Epsilon-greedy / Softmax — for discrete Q-learning, randomly select non-greedy actions with probability ε; (2) Noise-based — for DDPG, add Gaussian or Ornstein-Uhlenbeck noise to deterministic actions during collection; (3) Implicit — stochastic policies (Actor-Critic, PPO) explore via their action distribution variance; (4) Entropy Maximization — SAC explicitly rewards the policy for maintaining high entropy, making exploration a first-class objective rather than an add-on.

## Key Points from Sources

- **cs4756 Lecture 07**
- **cs4756 Lecture 10**

## Related Concepts

- [[Epsilon-Greedy]] (is a) — Epsilon-greedy is the simplest and most common exploration policy
- [[Softmax Exploration]] (is a) — Softmax exploration is a differentiable alternative to epsilon-greedy
- [[Q-Learning]] (used in) — Q-learning collects data using an exploration policy separate from the target policy
- [[Entropy-Regularized RL]] (related to) — Entropy maximization is the principled exploration mechanism in SAC
- [[DDPG]] (related to) — DDPG requires external noise injection because its policy is deterministic
