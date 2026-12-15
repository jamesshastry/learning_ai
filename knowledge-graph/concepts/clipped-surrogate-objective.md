---
aliases: ["PPO clipping", "ratio clipping", "clip objective", "clipped objective", "PPO-Clip", "L-CLIP"]
tags: [reinforcement-learning, stability, optimization, ppo, algorithm, policy-gradients]
type: concept
first_seen: cme295/04
sources:
  - course: cme295
    lecture: "04"
    timestamps: ["53:04", "56:06", "01:23:42"]
  - course: cmu-agents-f26
    lecture: "11"
    timestamps: ["36:42", "38:23", "39:07"]
  - course: cs224r
    lecture: "05"
    timestamps: ["29:47", "33:02", "35:09"]
  - course: cs234
    lecture: "06"
    timestamps: ["1:06:36", "1:08:26", "1:15:15"]
  - course: cs234
    lecture: "07"
    timestamps: ["06:42", "07:04"]
---
# Clipped Surrogate Objective

The objective min(rho*A, clip(rho, 1-eps, 1+eps)*A). For positive advantage it removes the incentive to push rho above 1+eps, and for negative advantage below 1-eps, creating a zero-gradient region so the policy cannot move too far from pi_old in one iteration. Using different lower and upper eps encourages exploration of low-probability tokens.

## Key Points from Sources

- **cme295 Lecture 04**
- **cmu-agents-f26 Lecture 11**
- **cs224r Lecture 05**
- **cs234 Lecture 06**
- **cs234 Lecture 07**

## Related Concepts

- [[Importance Sampling Ratio]] (uses) — Bounds the ratio pi_theta/pi_old
- [[KL Divergence]] (related to) — Complementary constraint; clipping is relative to pi_old, KL to pi_ref
- [[Group Relative Policy Optimization]] (part of) — PPO and GRPO both clip the current token's ratio.
- [[PPO]] (component of) — The core of the algorithm
- [[KL Divergence]] (contrasts with) — Alternative way to stay near the old policy
- [[PPO]] (part of) — The common PPO variant
- [[Adaptive KL Penalty PPO]] (contrasts with) — Replaces the explicit KL penalty
