---
aliases: ["Probabilistic Dynamics Model", "Stochastic Transition Model"]
tags: [dynamics, planning, stochastic]
type: concept
first_seen: cs4756/11
sources:
  - course: cs4756
    lecture: "11"
    timestamps: []
---
# Stochastic Dynamics Model

A dynamics model P_theta(s_{t+1} | s_t, a_t) that outputs a distribution over next states. The state trajectory distribution under a fixed action sequence is the product of per-step transitions: p(s_{1:T} | s_0, a_{0:T-1}) = prod_t P(s_{t+1} | s_t, a_t). Planning maximizes the expected return over this distribution. In practice, states are sampled and returns can be averaged across multiple rollouts per action sequence to reduce variance.

## Key Points from Sources

- **cs4756 Lecture 11**

## Related Concepts

- [[Deterministic Dynamics Model]] (contrasts with) — Stochastic models require sampling both actions and states; they better capture real-world uncertainty but are more expensive to plan with.
- [[Trajectory Optimization]] (part of) — The stochastic trajectory optimization objective maximizes expected reward, estimated by Monte Carlo rollouts.
