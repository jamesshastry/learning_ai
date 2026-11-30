---
aliases: []
tags: [batch-size, variance, noise]
type: concept
first_seen: cs312/04
sources:
  - course: cs312
    lecture: "04"
    timestamps: ["07:28", "07:57", "10:58"]
---
# Batch Size Jitter Scaling

Jitter scales as $1/\sqrt{B}$ because the variance of a batch mean is $\sigma^2/B$, so the std goes as $\sigma/\sqrt{B}$. Going from batch size 64 to 16 doubles the jitter and to 256 halves it, while the learning rate has almost no effect. This works because batch-sampling variance dominates the variance from model parameters.

## Key Points from Sources

- **cs312 Lecture 04**

## Related Concepts

- [[Training Loss Jitter]] (component of) — The explanation for its size
- [[Learning Rate]] (contrasts with) — LR has little effect on jitter
