---
aliases: ["DQN", "Deep Q-Learning"]
tags: [reinforcement-learning, deep-rl, atari, q-learning, deep-learning, landmark, architecture]
type: concept
first_seen: cs224r/06
sources:
  - course: cs224r
    lecture: "06"
    timestamps: ["42:51", "58:23"]
  - course: cs234
    lecture: "04"
    timestamps: ["01:05:56", "01:14:08"]
  - course: cs4756
    lecture: "07"
    timestamps: []
  - course: mit-6s191
    lecture: "05"
    timestamps: ["25:02", "31:04"]
---
# Deep Q-Network

The landmark deep RL algorithm (Mnih et al., DeepMind, 2015) that applies Q-learning with a convolutional neural network (CNN) to learn directly from pixel inputs on Atari games. Key innovations: (1) experience replay to break temporal correlations, (2) target network with periodic syncing to stabilize Bellman targets, (3) frame stacking and preprocessing (grayscale, downsampling). Described as "a classic which substantially launched the field of deep RL."

## Key Points from Sources

- **cs224r Lecture 06**
- **cs234 Lecture 04**
- **cs4756 Lecture 07**
- **mit-6s191 Lecture 05**

## Related Concepts

- [[Overestimation Bias]] (related to) — Plain DQN substantially overestimates Q-values
- [[Replay Buffer]] (uses) — Samples random minibatches of stored transitions
- [[Target Network]] (uses) — Targets computed with frozen weights w minus
- [[Q-Learning]] (uses) — Targets are Q-learning targets
- [[Q-Learning]] (is a) — DQN is Q-learning with a deep CNN and experience replay
- [[Epsilon-Greedy Exploration]] (uses) — DQN uses ε-greedy exploration during training
- [[Q-Function]] (approximates) — DQN learns to approximate the Q-function from experience.
