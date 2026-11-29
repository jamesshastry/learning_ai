---
aliases: ["quadratic cost of long horizons", "signal-per-dollar decay"]
tags: [reinforcement-learning, credit-assignment, training-economics, scaling]
type: concept
first_seen: agentic-ai-summit-2026/16
sources:
  - course: agentic-ai-summit-2026
    lecture: "16"
    timestamps: ["04:37", "05:34"]
---
# Quadratic Learning Signal Decay

Sampling a trajectory of n tokens costs roughly n (worse under quadratic attention), while a single trajectory-level reward with no token-level credit assignment provides only ~1/n information per token. The learning signal per unit cost therefore decays quadratically in horizon length, making long-horizon RL far more expensive to scale than a linear money-for-horizon trade.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 16**

## Related Concepts

- [[Long Horizon Agents]] (contrasts with) — the first economic obstacle to simply scaling RL to arbitrary horizons
- [[Value Function]] (enabled by) — good value functions would supply the intra-trajectory credit assignment that is missing
