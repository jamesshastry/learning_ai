---
aliases: ["GRU"]
tags: [gru, sequence-models, architecture, recurrence, gating]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: []
  - course: cs312
    lecture: "13"
    timestamps: []
---
# Gated Recurrent Unit

A simplified LSTM that merges the forget and input gates and merges cell and output: $h_t=(1-z_t)\odot h_{t-1}+z_t\odot\tilde h_t$. One recurrent state suffices if the goal is to forget only when needed for new information. Large searches found GRU and LSTM about the best after tuning.

## Key Points from Sources

- **cs312 Lecture 12**
- **cs312 Lecture 13**

## Related Concepts

- [[LSTM]] (contrasts with) — Merges gates and states
- [[Data-Dependent Gating]] (uses) — The gate depends on the input
- [[Recurrent Neural Network]] (contrasts with) — Gated versus plain recurrence
