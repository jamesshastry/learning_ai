---
aliases: ["Baseline", "Baseline Function", "policy gradient baseline", "control variate", "baseline"]
tags: [reinforcement-learning, variance-reduction, policy-gradients]
type: concept
first_seen: cs221/09
sources:
  - course: cs221
    lecture: "09"
    timestamps: ["1:08:05", "1:10:53"]
  - course: cs224r
    lecture: "03"
    timestamps: ["41:40", "42:35", "43:30", "48:18"]
  - course: cs224r
    lecture: "04"
    timestamps: ["20:37", "21:23"]
  - course: cs234
    lecture: "05"
    timestamps: ["01:05:23", "01:07:00", "01:07:45"]
  - course: cs234
    lecture: "06"
    timestamps: ["05:03", "06:08", "12:22"]
  - course: cs312
    lecture: "19"
    timestamps: []
  - course: cs4756
    lecture: "08"
    timestamps: []
---
# Baseline Subtraction

Subtracting any scalar constant b (with respect to action a) from the reward in the policy gradient estimator reduces variance without introducing bias. The key fact is E_{τ~p_θ}[∇_θ log p_θ(τ) · b] = 0 for any constant b, which follows because ∫ ∇_θ p_θ(τ) dτ = ∇_θ ∫ p_θ(τ) dτ = ∇_θ 1 = 0. A simple choice is the average reward b = (1/N) Σ_i R(τ_i). The optimal baseline minimizes variance per gradient element h: b^h = <(Σ_k ∇_{θ_h} log π_θ)^2 Σ_l a_l r_l> / <(Σ_k ∇_{θ_h} log π_θ)^2>. Without a baseline, all-positive rewards make even bad actions more likely (just less so than good actions), which produces high-variance gradients.

## Key Points from Sources

- **cs221 Lecture 09**
- **cs224r Lecture 03**
- **cs224r Lecture 04**
- **cs234 Lecture 05**
- **cs234 Lecture 06**
- **cs312 Lecture 19**
- **cs4756 Lecture 08**

## Related Concepts

- [[Control Variates]] (example of) — zero-mean offset
- [[REINFORCE]] (component of) — improves the estimator
- [[Policy Gradient Variance]] (related to) — Reduces variance of the estimate
- [[Log-Derivative Trick]] (uses) — The zero-expectation proof reverses the trick
- [[Actor-Critic]] (prerequisite for) — A learned value function becomes a state-dependent baseline next lecture
- [[Advantage Function]] (enables) — Q minus V baseline equals the advantage
- [[Policy Gradients]] (part of) — A variance-reduction device for the gradient estimator
- [[REINFORCE]] (related to) — Applied on top of REINFORCE
- [[Advantage Function]] (prerequisite for) — A value baseline leads to the advantage
- [[Policy Gradients]] (component of) — Variance reduction inside the likelihood-ratio gradient
- [[Value Function]] (uses) — V(s_t) is the natural baseline
- [[Score Centering]] (prerequisite for) — Centering restores baseline invariance
- [[Reward-to-Go]] (complementary to) — Both reduce variance and can be combined
- [[REINFORCE]] (improves) — Baseline is typically added to REINFORCE as a standard variance reduction
