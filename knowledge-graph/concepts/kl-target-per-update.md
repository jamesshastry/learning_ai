---
aliases: ["target_kl"]
tags: [reinforcement-learning, optimization, step-size]
type: concept
first_seen: cs312/20
sources:
  - course: cs312
    lecture: "20"
    timestamps: []
---
# KL Target per Update

The KL step size the update aims for, called target_kl in the plots. Forward progress stayed near 1,500 from 0.01 to 0.1, but that flat pattern broke at 0.005. The median learning rate rose as the target grew.

## Key Points from Sources

- **cs312 Lecture 20**

## Related Concepts

- [[KL Divergence]] (uses) — The target bounds how far one update moves the policy
- [[Effective Learning Rate]] (related to) — Both describe the real size of a step
