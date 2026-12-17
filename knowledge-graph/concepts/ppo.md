---
aliases: ["Proximal Policy Optimization"]
tags: [reinforcement-learning, rlhf, preference-tuning, ppo, algorithm, policy-gradients, trust-region, policy-gradient, quiz, off-policy, policy-optimization, weight-optimization, training, distribution-shift]
type: concept
first_seen: cme295/04
sources:
  - course: cme295
    lecture: "04"
    timestamps: ["40:40", "51:04", "01:11:44"]
  - course: cs224r
    lecture: "05"
    timestamps: ["31:38", "42:08", "43:05"]
  - course: cs234
    lecture: "06"
    timestamps: ["03:42", "1:02:46", "1:17:43"]
  - course: cs234
    lecture: "07"
    timestamps: ["05:48", "28:25", "42:26"]
  - course: cs234
    lecture: "08"
    timestamps: ["1:09:30", "1:12:32"]
  - course: cs234
    lecture: "09"
    timestamps: ["09:46", "25:30", "44:55"]
  - course: cs234
    lecture: "16"
    timestamps: ["01:45", "02:06", "56:25"]
  - course: cs312
    lecture: "19"
    timestamps: []
  - course: cs329a
    lecture: "04"
    timestamps: ["29:07", "30:17", "32:22"]
  - course: cs329a
    lecture: "06"
    timestamps: ["44:00", "44:31", "54:10"]
  - course: cs329z
    lecture: "09"
    timestamps: ["59:52", "1:01:03", "1:01:56"]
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
- **cs224r Lecture 05**
- **cs234 Lecture 06**
- **cs234 Lecture 07**
- **cs234 Lecture 08**
- **cs234 Lecture 09**
- **cs234 Lecture 16**
- **cs312 Lecture 19**
- **cs329a Lecture 04**
- **cs329a Lecture 06**
- **cs329z Lecture 09**
- **cs336 Lecture 15**
- **cs4756 Lecture 08**

## Related Concepts

- [[Value Function]] (uses) — Value model trained jointly with the policy
- [[Clipped Surrogate Objective]] (uses) — Limits per-iteration policy change
- [[RLHF]] (enables) — Classic optimizer for RLHF preference tuning
- [[Group Relative Policy Optimization]] (contrasts with) — GRPO removes the value function
- [[Generalized Advantage Estimation]] (uses) — Advantage estimator
- [[Soft Actor-Critic]] (contrasts with) — Stable and less efficient versus efficient and harder to tune
- [[Policy Gradients]] (related to) — Advanced policy gradient method
- [[TRPO]] (contrasts with) — Similar trust-region idea, simpler and faster
- [[Policy Gradient Step Size Problem]] (related to) — Addresses the step size and sample efficiency issues
- [[Adaptive KL Penalty PPO]] (uses) — The other PPO variant
- [[Monotonic Improvement Theory]] (related to) — The theory motivating the conservative updates
- [[RLHF]] (component of) — third stage
- [[DPO]] (contrasts with) — The DPO-vs-PPO debate is a main theme
- [[Importance Sampling Ratio]] (uses) — Ratio over actions only
- [[Distribution Shift]] (related to) — Clipping limits extrapolation and state distribution change
- [[Importance Sampling]] (uses) — Clips the importance ratio
- [[RLHF]] (related to) — Policy step in the RLHF diagram
- [[RLEF]] (enables) — Training algorithm for execution-feedback RL
- [[Actor-Critic]] (example of) — PPO uses a learned critic
- [[Group Relative Policy Optimization]] (prerequisite for) — GRPO removes the value model
- [[Advantage Function]] (uses) — Per-token advantages via GAE
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
- [[TRPO]] (approximates) — PPO approximates TRPO's exact KL constraint with a clipping objective
- [[On-Policy Learning]] (mitigates) — Clipping bounds distribution shift between consecutive updates
