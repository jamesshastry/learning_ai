---
aliases: ["Monte Carlo policy gradient", "Direct Policy Gradients", "REINFORCE", "Williams 1992", "vanilla policy gradient", "Policy Gradient"]
tags: [reinforcement-learning, optimization, theory, algorithm, policy-gradients, on-policy, policy-gradient, algorithms]
type: concept
first_seen: cmu-agents-f26/09
sources:
  - course: cmu-agents-f26
    lecture: "09"
    timestamps: ["32:00", "40:02"]
  - course: cs4756
    lecture: "06"
    timestamps: []
  - course: cs4756
    lecture: "08"
    timestamps: []
  - course: cs4756
    lecture: "09"
    timestamps: []
---
# Policy Gradients

The foundational policy gradient algorithm (Williams, 1992). Iterates: (1) Collect N rollout trajectories {(s_i, a_i, s_i', r_i)} under the current policy π_θ; (2) compute the gradient estimate ∇̂_θ J(θ) = (1/N) Σ_i [(Σ_t ∇_θ log π_θ(a_{i,t}|s_{i,t}))(Σ_t R(s_{i,t}, a_{i,t}))]; (3) update θ ← θ + α ∇̂_θ J(θ). Compared to behavior cloning, the only difference is the trajectory return multiplier — REINFORCE formalizes "trial and error" by making high-return trajectories more likely and low-return trajectories less likely. REINFORCE is on-policy: trajectories must be collected fresh for each update.

## Key Points from Sources

- **cmu-agents-f26 Lecture 09**
- **cs4756 Lecture 06**
- **cs4756 Lecture 08**
- **cs4756 Lecture 09**

## Related Concepts

- [[Reward Baseline]] (related to) — A baseline reduces estimator variance without biasing its expectation.
- [[RL Algorithm Anatomy]] (part of) — Policy gradients estimate return via MC rollout and improve policy via gradient ascent
- [[Q-Value Function]] (related to) — Actor-critic methods augment policy gradients with a fitted Q or V as a baseline
- [[Policy Gradient Theorem]] (implements) — REINFORCE is the Monte Carlo implementation of the policy gradient theorem
- [[Reward-to-Go]] (improved by) — Reward-to-go replaces full trajectory return to reduce variance
- [[Baseline Subtraction]] (improved by) — Subtracting a baseline further reduces variance without bias
- [[Actor-Critic]] (contrasts with) — Actor-critic replaces MC returns with a learned critic to reduce variance
- [[Bias-Variance Tradeoff]] (related to) — REINFORCE is the unbiased, high-variance end of the tradeoff spectrum
