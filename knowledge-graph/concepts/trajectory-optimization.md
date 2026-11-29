---
aliases: ["Trajectory Planning", "Open-Loop Planning"]
tags: [planning, trajectory-optimization, model-based-rl]
type: concept
first_seen: cs4756/11
sources:
  - course: cs4756
    lecture: "11"
    timestamps: []
---
# Trajectory Optimization

The problem of finding an action sequence a_{0:T-1} that maximizes the expected cumulative reward subject to dynamics constraints. Formulated as:
  max_{a_{0:T-1}} E_{s_{1:T}}[ sum_t R(s_t, a_t) | s_0, a_{0:T-1} ]
subject to s_{t+1} ~ P(s_{t+1} | s_t, a_t). In the deterministic case, sampling-based planning rolls out N candidate action sequences through the dynamics model, scores each by total reward, and selects the best. In the stochastic case, states are also sampled from the transition distribution.

## Key Points from Sources

- **cs4756 Lecture 11**

## Related Concepts

- [[Model-Based Reinforcement Learning]] (part of) — Trajectory optimization is the core planning primitive in MBRL — it is how the dynamics model is used to select actions.
- [[Model Predictive Control]] (enables) — MPC applies trajectory optimization repeatedly in a receding-horizon closed-loop fashion.
- [[Cross-Entropy Method]] (enables) — CEM is an efficient algorithm for solving the trajectory optimization problem when the search space is large.
