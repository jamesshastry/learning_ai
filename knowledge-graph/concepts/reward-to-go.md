---
aliases: ["future return", "Returns-to-Go", "causality trick"]
tags: [reinforcement-learning, credit-assignment, variance-reduction, policy-gradients, causality]
type: concept
first_seen: cmu-agents-f26/09
sources:
  - course: cmu-agents-f26
    lecture: "09"
    timestamps: ["01:03:00"]
  - course: cs221
    lecture: "09"
    timestamps: ["1:11:09", "1:11:21"]
  - course: cs224r
    lecture: "03"
    timestamps: ["31:11", "32:04", "34:12"]
  - course: cs4756
    lecture: "08"
    timestamps: []
---
# Reward-to-Go

A variance-reduction technique for policy gradients based on the causality principle: the policy at time t' cannot causally affect rewards at time t when t < t'. This holds regardless of the Markov assumption. Applying causality replaces the full trajectory return with the future return (reward-to-go): Q̂_t = Σ_{t'=t}^{T-1} R(s_{t'}, a_{t'}). The gradient becomes: ∇_θ J(θ) = E_{τ~p_θ}[Σ_t ∇_θ log π_θ(a_t|s_t) · (Σ_{t'≥t} R(s_{t'}, a_{t'}))]. This estimator is unbiased (the dropped terms have zero expectation) and has strictly lower variance than the full-return estimator.

## Key Points from Sources

- **cmu-agents-f26 Lecture 09**
- **cs221 Lecture 09**
- **cs224r Lecture 03**
- **cs4756 Lecture 08**

## Related Concepts

- [[Advantage Function]] (related to) — Reward-to-go can be centered by a baseline for lower-variance credit assignment.
- [[REINFORCE]] (related to) — variance-reduced variant
- [[Policy Gradient Variance]] (related to) — Reduces variance without bias
- [[Baseline Subtraction]] (related to) — Can be combined, with care over the number of summed terms
- [[REINFORCE]] (improves) — Reward-to-go is a drop-in replacement for the full-return term in REINFORCE
- [[Baseline Subtraction]] (complementary to) — Both are orthogonal variance reduction techniques that can be combined
