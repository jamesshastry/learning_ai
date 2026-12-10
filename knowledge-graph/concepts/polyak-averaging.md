---
aliases: ["soft target update", "exponential moving average target", "Iterate Averaging", "exponential moving average", "EMA update"]
tags: [reinforcement-learning, stability, averaging, optimization, target-network]
type: concept
first_seen: cs224r/T1
sources:
  - course: cs224r
    lecture: "T1"
    timestamps: ["34:43", "34:57", "35:36", "37:24"]
  - course: cs312
    lecture: "08"
    timestamps: ["39:42", "40:15", "45:45", "50:59"]
  - course: cs4756
    lecture: "10"
    timestamps: []
---
# Polyak Averaging

A parameter update rule that maintains a running weighted average of network parameters: φ_targ ← ρ φ_targ + (1−ρ) φ, with ρ ∈ (0,1) close to 1. Used to update target networks in deep RL (DQN, DDPG, SAC). The resulting target network parameters change slowly and smoothly, providing stable regression targets. Contrast with hard updates (copying weights periodically) which can cause abrupt target shifts. ρ is a hyperparameter; typical values are 0.995–0.999.

## Key Points from Sources

- **cs224r Lecture T1**
- **cs312 Lecture 08**
- **cs4756 Lecture 10**

## Related Concepts

- [[Target Network]] (component of) — One of two update schemes
- [[Exponential Moving Average of Weights]] (related to) — Recency-weighted variant
- [[Steady-State Risk]] (related to) — Removes the steady-state floor
- [[Weight Averaging]] (contrasts with) — WiSE-FT shows EMA and init-endpoint averaging help differently
- [[Target Network]] (implements) — Polyak averaging is the standard update rule for target networks in deep RL
