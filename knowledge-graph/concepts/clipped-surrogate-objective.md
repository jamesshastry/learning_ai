---
aliases: ["PPO clipping", "ratio clipping", "clip objective"]
tags: [reinforcement-learning, stability]
type: concept
first_seen: cme295/04
sources:
  - course: cme295
    lecture: "04"
    timestamps: ["53:04", "56:06", "01:23:42"]
---
# Clipped Surrogate Objective

The objective min(rho*A, clip(rho, 1-eps, 1+eps)*A). For positive advantage it removes the incentive to push rho above 1+eps, and for negative advantage below 1-eps, creating a zero-gradient region so the policy cannot move too far from pi_old in one iteration. Using different lower and upper eps encourages exploration of low-probability tokens.

## Key Points from Sources

- **cme295 Lecture 04**

## Related Concepts

- [[Importance Sampling Ratio]] (uses) — Bounds the ratio pi_theta/pi_old
- [[KL Divergence]] (related to) — Complementary constraint; clipping is relative to pi_old, KL to pi_ref
