---
aliases: ["multi-teacher OPD"]
tags: [distillation, post-training]
type: concept
first_seen: cme295/04
sources:
  - course: cme295
    lecture: "04"
    timestamps: ["01:42:12", "01:42:41"]
---
# Multi-Teacher On-Policy Distillation

Train per-domain expert models with verifiable-reward RL, then on-policy distill the student against the expert for each domain. This avoids the forgetting and parameter interference seen when post-training RL targets many objectives in a single model, and it was shown to be more efficient.

## Key Points from Sources

- **cme295 Lecture 04**

## Related Concepts

- [[On-Policy Distillation]] (example of) — Uses multiple domain-expert teachers
- [[Reinforcement Learning with Verifiable Rewards]] (uses) — Experts are trained with RLVR per domain
