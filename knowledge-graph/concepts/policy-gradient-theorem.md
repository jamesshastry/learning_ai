---
aliases: ["Policy Gradient Identity", "policy gradient theorem for general objectives", "policy gradient", "direct policy differentiation"]
tags: [reinforcement-learning, policy-gradient, math, theory, policy-gradients, rl-theory, gradient-estimation]
type: concept
first_seen: cs221/09
sources:
  - course: cs221
    lecture: "09"
    timestamps: ["48:09", "48:23"]
  - course: cs234
    lecture: "05"
    timestamps: ["57:16", "57:52"]
  - course: cs4756
    lecture: "08"
    timestamps: []
---
# Policy Gradient Theorem

States that the gradient of expected return with respect to policy parameters equals an expectation over trajectories sampled from the current policy: ∇_θ J(θ) = E_{τ ~ p_θ(τ)}[∇_θ log p_θ(τ) · R(τ)]. The key insight is that differentiating through the trajectory distribution p_θ(τ) becomes tractable via the log-derivative trick, converting an intractable integral into a Monte Carlo estimable expectation. Crucially, the gradient of log p_θ(τ) depends only on ∇_θ log π_θ(a_t|s_t) — the unknown dynamics P(s_{t+1}|s_t, a_t) cancel out.

## Key Points from Sources

- **cs221 Lecture 09**
- **cs234 Lecture 05**
- **cs4756 Lecture 08**

## Related Concepts

- [[Log-Derivative Trick]] (uses) — key step in the derivation
- [[REINFORCE]] (enables) — sample one rollout to estimate it
- [[Likelihood Ratio Policy Gradient]] (related to) — Generalizes the trajectory-return form
- [[Q-Function]] (uses) — The weight on the score function
- [[REINFORCE]] (instantiated by) — REINFORCE is the Monte Carlo algorithm that implements this theorem
