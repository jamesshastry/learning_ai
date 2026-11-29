---
aliases: ["p_θ(τ)", "rollout distribution"]
tags: [policy-gradients, mdp, math]
type: concept
first_seen: cs4756/08
sources:
  - course: cs4756
    lecture: "08"
    timestamps: []
---
# Trajectory Distribution

The probability distribution over full trajectories τ = (s_0, a_0, s_1, a_1, ..., s_{T-1}, a_{T-1}) induced by policy π_θ and environment dynamics P. Factored as: p_θ(τ) = P(s_0) Π_{t=0}^{T-1} π_θ(a_t|s_t) P(s_{t+1}|s_t, a_t). The log of p_θ(τ) decomposes into terms from the initial state distribution, the policy, and the dynamics. When taking ∇_θ, only the policy terms ∇_θ log π_θ(a_t|s_t) survive; the dynamics and initial state terms are independent of θ and vanish.

## Key Points from Sources

- **cs4756 Lecture 08**

## Related Concepts

- [[Policy Gradient Theorem]] (central to) — The trajectory distribution is the distribution over which the policy gradient expectation is taken
- [[Log-Derivative Trick]] (applied to) — The log-derivative trick is applied to p_θ(τ) to derive the gradient estimator
