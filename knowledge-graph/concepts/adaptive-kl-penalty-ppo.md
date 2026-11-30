---
aliases: ["PPO-Penalty", "KL-penalized PPO", "Adaptive KL Penalty"]
tags: [ppo, algorithm, policy-gradients, kl-divergence]
type: concept
first_seen: cs234/06
sources:
  - course: cs234
    lecture: "06"
    timestamps: ["1:03:07", "1:05:15", "1:05:39"]
  - course: cs234
    lecture: "07"
    timestamps: ["06:35", "41:38"]
---
# Adaptive KL Penalty PPO

A PPO variant maximizing the surrogate objective minus beta_k times the mean KL divergence between the old and new policies, using K minibatch SGD steps. After each iteration beta is doubled if the KL exceeds 1.5 times the target and halved if it is below target divided by 1.5. It may violate the constraint and gives no guarantee.

## Key Points from Sources

- **cs234 Lecture 06**
- **cs234 Lecture 07**

## Related Concepts

- [[PPO]] (part of) — One of two PPO variants
- [[KL Divergence]] (uses) — Penalizes policy change in KL
- [[Clipped Surrogate Objective]] (contrasts with) — The other, more common PPO variant
- [[PPO]] (component of) — One of the two PPO variants
- [[Monotonic Improvement Theory]] (related to) — Practical replacement for the theory's large-constant penalty
