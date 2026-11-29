---
aliases: ["control variate", "baseline"]
tags: [policy-gradients, variance-reduction]
type: concept
first_seen: cs4756/08
sources:
  - course: cs4756
    lecture: "08"
    timestamps: []
---
# Baseline Subtraction

Subtracting any scalar constant b (with respect to action a) from the reward in the policy gradient estimator reduces variance without introducing bias. The key fact is E_{τ~p_θ}[∇_θ log p_θ(τ) · b] = 0 for any constant b, which follows because ∫ ∇_θ p_θ(τ) dτ = ∇_θ ∫ p_θ(τ) dτ = ∇_θ 1 = 0. A simple choice is the average reward b = (1/N) Σ_i R(τ_i). The optimal baseline minimizes variance per gradient element h: b^h = <(Σ_k ∇_{θ_h} log π_θ)^2 Σ_l a_l r_l> / <(Σ_k ∇_{θ_h} log π_θ)^2>. Without a baseline, all-positive rewards make even bad actions more likely (just less so than good actions), which produces high-variance gradients.

## Key Points from Sources

- **cs4756 Lecture 08**

## Related Concepts

- [[Reward-to-Go]] (complementary to) — Both reduce variance and can be combined
- [[REINFORCE]] (improves) — Baseline is typically added to REINFORCE as a standard variance reduction
