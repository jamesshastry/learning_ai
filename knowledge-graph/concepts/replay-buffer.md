---
aliases: ["Experience Replay", "Replay Memory"]
tags: [reinforcement-learning, infrastructure, off-policy, sample-efficiency, algorithms]
type: concept
first_seen: cs4756/07
sources:
  - course: cs4756
    lecture: "07"
    timestamps: []
  - course: cs4756
    lecture: "09"
    timestamps: []
---
# Replay Buffer

A dataset D of past transitions (s, a, s', r) collected by the agent during training. Allows off-policy learning by reusing past experience rather than discarding it after each policy update. In actor-critic, using a naive replay buffer requires two fixes: (1) bootstrap value targets using fresh on-policy actions (not buffered actions), and (2) compute policy gradients with fresh on-policy actions sampled from the current pi_theta.

## Key Points from Sources

- **cs4756 Lecture 07**
- **cs4756 Lecture 09**

## Related Concepts

- [[DQN]] (used in) — DQN introduced experience replay as a key component of deep Q-learning
- [[Off-Policy Learning]] (related to) — Experience replay is enabled by the off-policy nature of Q-learning
- [[Update-to-Data Ratio]] (related to) — Replay buffers allow many gradient updates per collected sample (high UTD)
- [[Off-Policy Actor-Critic]] (related to) — Replay buffer enables off-policy actor-critic by reusing past transitions
- [[State Distribution Mismatch]] (related to) — States in the buffer do not follow the current pi_theta distribution
