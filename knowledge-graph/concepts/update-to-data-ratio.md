---
aliases: ["UTD Ratio", "UTD"]
tags: [reinforcement-learning, hyperparameter]
type: concept
first_seen: cs4756/07
sources:
  - course: cs4756
    lecture: "07"
    timestamps: []
---
# Update-to-Data Ratio

The ratio of gradient update steps to environment data collection steps: UTD = N_update / N_data. A UTD of 1 means one gradient step per collected transition (classic Q-learning). Higher UTD (e.g., 20) means more gradient updates per sample, improving sample efficiency but risking instability due to overfit targets. A key hyperparameter in modern off-policy RL algorithms.

## Key Points from Sources

- **cs4756 Lecture 07**

## Related Concepts

- [[Replay Buffer]] (related to) — High UTD is only possible because replay buffers store past transitions for reuse
- [[Deep Q-Network]] (related to) — UTD ratio governs how aggressively the Q-network is trained relative to data collection
