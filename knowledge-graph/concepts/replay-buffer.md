---
aliases: ["experience replay", "replay memory", "Experience Replay", "Replay Memory"]
tags: [reinforcement-learning, off-policy, data-efficiency, deep-rl, infrastructure, sample-efficiency, algorithms]
type: concept
first_seen: cs224r/04
sources:
  - course: cs224r
    lecture: "04"
    timestamps: []
  - course: cs224r
    lecture: "05"
    timestamps: ["47:17", "48:34", "49:00"]
  - course: cs224r
    lecture: "06"
    timestamps: ["33:58", "36:31", "39:32"]
  - course: cs224r
    lecture: "T1"
    timestamps: ["40:00", "40:14", "40:38", "41:07"]
  - course: cs234
    lecture: "04"
    timestamps: ["01:07:10", "01:16:09"]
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

- **cs224r Lecture 04**
- **cs224r Lecture 05**
- **cs224r Lecture 06**
- **cs224r Lecture T1**
- **cs234 Lecture 04**
- **cs4756 Lecture 07**
- **cs4756 Lecture 09**

## Related Concepts

- [[Soft Actor-Critic]] (enables) — SAC uses a replay buffer
- [[Q-Function]] (related to) — Fitting Q makes buffer reuse valid
- [[On-Policy vs Off-Policy]] (enables) — Mixed-policy data in the buffer makes learning off-policy
- [[Q-Learning]] (component of) — Enables off-policy reuse of experience
- [[Deep Q-Network]] (component of) — One of the two DQN fixes
- [[Deep Q-Network]] (used in) — DQN introduced experience replay as a key component of deep Q-learning
- [[Off-Policy Learning]] (related to) — Experience replay is enabled by the off-policy nature of Q-learning
- [[Update-to-Data Ratio]] (related to) — Replay buffers allow many gradient updates per collected sample (high UTD)
- [[Off-Policy Actor-Critic]] (related to) — Replay buffer enables off-policy actor-critic by reusing past transitions
- [[Covariate Shift]] (related to) — States in the buffer do not follow the current pi_theta distribution
