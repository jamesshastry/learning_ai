---
aliases: ["score function trick", "likelihood ratio trick", "Score Function Trick", "log gradient trick", "score function estimator"]
tags: [math, reinforcement-learning, policy-gradient, policy-gradients, gradient-estimation]
type: concept
first_seen: cme295/04
sources:
  - course: cme295
    lecture: "04"
    timestamps: ["18:44", "20:41"]
  - course: cs221
    lecture: "09"
    timestamps: ["46:06", "46:47"]
  - course: cs224r
    lecture: "03"
    timestamps: ["09:07", "11:06", "14:57"]
  - course: cs224r
    lecture: "09"
    timestamps: ["17:15", "18:44"]
  - course: cs4756
    lecture: "08"
    timestamps: []
---
# Log-Derivative Trick

A mathematical identity used to differentiate expectations with respect to distribution parameters. The identity is: ∇_θ log p_θ(τ) = ∇_θ p_θ(τ) / p_θ(τ), which rearranges to p_θ(τ) ∇_θ log p_θ(τ) = ∇_θ p_θ(τ). Substituting this into ∫ ∇_θ p_θ(τ) R(τ) dτ yields ∫ p_θ(τ) ∇_θ log p_θ(τ) R(τ) dτ = E_{τ~p_θ}[∇_θ log p_θ(τ) R(τ)], which can be approximated by sampling trajectories. The gradient of log p_θ(τ) reduces to Σ_t ∇_θ log π_θ(a_t|s_t) because log P(s_0) and log P(s_{t+1}|s_t,a_t) have no dependence on θ.

## Key Points from Sources

- **cme295 Lecture 04**
- **cs221 Lecture 09**
- **cs224r Lecture 03**
- **cs224r Lecture 09**
- **cs4756 Lecture 08**

## Related Concepts

- [[Policy Gradients]] (prerequisite for) — Core step in deriving the policy gradient
- [[Policy Gradient Theorem]] (enables) — makes the gradient an expectation
- [[Baseline Subtraction]] (enables) — Used in reverse to show a constant baseline has zero expected effect
- [[REINFORCE]] (enables) — Yields the estimator
- [[Policy Gradients]] (part of) — Core derivation step
