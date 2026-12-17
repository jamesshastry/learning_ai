---
aliases: []
tags: [reinforcement-learning, regularization]
type: concept
first_seen: cs312/20
sources:
  - course: cs312
    lecture: "20"
    timestamps: []
---
# KL Penalty to a Reference Policy

A penalty of c_KL times KL(pi_theta || pi_ref) during fine-tuning on a proxy. With the coin at 0.4, c_KL of 0.1 gave a mean true return of 0.06, while 0.3 gave 0.87 and 1 gave 0.90. The penalty has to outweigh the gain from drifting to the exploit.

## Key Points from Sources

- **cs312 Lecture 20**

## Related Concepts

- [[KL Divergence]] (uses) — The penalty measures drift from the reference policy
- [[Reward Hacking]] (related to) — Too small a penalty no longer held the policy
