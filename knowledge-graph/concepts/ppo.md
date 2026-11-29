---
aliases: ["Proximal Policy Optimization"]
tags: [reinforcement-learning, rlhf, preference-tuning, training, policy-gradients, algorithm, distribution-shift]
type: concept
first_seen: cme295/04
sources:
  - course: cme295
    lecture: "04"
    timestamps: ["40:40", "51:04", "01:11:44"]
  - course: cs336
    lecture: "15"
    timestamps: ["15:00"]
  - course: cs4756
    lecture: "08"
    timestamps: []
---
# PPO

Proximal Policy Optimization (Schulman et al., 2017). A practical alternative to TRPO that approximates the KL trust-region constraint via a clipped surrogate objective. Instead of solving a constrained optimization problem, PPO clips the probability ratio r_t(θ) = π_{θ+}(a_t|s_t) / π_θ(a_t|s_t) to stay within [1-ε, 1+ε]. This prevents the policy from moving too far from the data-collecting policy without requiring second-order optimization. PPO is more widely used in practice than TRPO (including in RLHF for LLMs) due to its simplicity and stability.

## Key Points from Sources

- **cme295 Lecture 04**
- **cs336 Lecture 15**
- **cs4756 Lecture 08**

## Related Concepts

- [[Value Function]] (uses) — Value model trained jointly with the policy
- [[Clipped Surrogate Objective]] (uses) — Limits per-iteration policy change
- [[Reinforcement Learning from Human Feedback]] (enables) — Classic optimizer for RLHF preference tuning
- [[Group Relative Policy Optimization]] (contrasts with) — GRPO removes the value function
- [[Transformer]] (related to) — Foundational concept in modern LLM development
- [[TRPO]] (approximates) — PPO approximates TRPO's exact KL constraint with a clipping objective
- [[On-Policy Learning]] (mitigates) — Clipping bounds distribution shift between consecutive updates
