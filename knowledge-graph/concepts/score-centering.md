---
aliases: []
tags: [off-policy, policy-gradients]
type: concept
first_seen: cs312/19
sources:
  - course: cs312
    lecture: "19"
    timestamps: []
---
# Score Centering

Centering the score, s_tilde = s_x - E[s_x] under pi_gen, restores baseline invariance for the off-policy gradient. The update becomes Cov_q(R, s), so only the sampling distribution differs from the on-policy update, and the gradient stays biased. On slide 56 it reaches about 30% training accuracy under INT8 with INT4 KV, while truncated importance sampling reaches about 13%.

## Key Points from Sources

- **cs312 Lecture 19**

## Related Concepts

- [[Baseline Subtraction]] (enables) — Baseline is free again
- [[Cross-Entropy Loss]] (related to) — The removed term drives cloning and drifting
