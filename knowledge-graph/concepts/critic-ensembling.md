---
aliases: ["Q-ensemble", "ensemble of critics"]
tags: [reinforcement-learning, uncertainty]
type: concept
first_seen: cs224r/T1
sources:
  - course: cs224r
    lecture: "T1"
    timestamps: ["47:49", "48:07", "50:00"]
---
# Critic Ensembling

Uses an ensemble of Q-networks to estimate epistemic uncertainty and takes a min reduction over them for a pessimistic estimate. Differently initialized networks make different errors across states, so the min cancels much of the noise. SAC-N and EDAC scale the ensemble up for offline RL.

## Key Points from Sources

- **cs224r Lecture T1**

## Related Concepts

- [[Overestimation Bias]] (contrasts with) — Reduces it by underestimating
- [[Double Q-Learning]] (related to) — The ensemble-of-two special case
