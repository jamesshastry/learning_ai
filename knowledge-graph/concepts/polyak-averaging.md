---
aliases: ["exponential moving average", "EMA update", "soft target update"]
tags: [stability, target-network, optimization]
type: concept
first_seen: cs4756/10
sources:
  - course: cs4756
    lecture: "10"
    timestamps: []
---
# Polyak Averaging

A parameter update rule that maintains a running weighted average of network parameters: φ_targ ← ρ φ_targ + (1−ρ) φ, with ρ ∈ (0,1) close to 1. Used to update target networks in deep RL (DQN, DDPG, SAC). The resulting target network parameters change slowly and smoothly, providing stable regression targets. Contrast with hard updates (copying weights periodically) which can cause abrupt target shifts. ρ is a hyperparameter; typical values are 0.995–0.999.

## Key Points from Sources

- **cs4756 Lecture 10**

## Related Concepts

- [[Target Network]] (implements) — Polyak averaging is the standard update rule for target networks in deep RL
