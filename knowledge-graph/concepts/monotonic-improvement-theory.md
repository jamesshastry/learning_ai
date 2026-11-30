---
aliases: ["relative policy performance bound"]
tags: [theory, policy-search, guarantees]
type: concept
first_seen: cs234/07
sources:
  - course: cs234
    lecture: "07"
    timestamps: ["29:06", "32:16", "38:25", "40:44"]
---
# Monotonic Improvement Theory

The result that J(pi') - J(pi) is at least L_pi(pi') minus C times the square root of the expected KL divergence under the old state distribution. Maximizing this lower bound yields a new policy at least as good as the old one, because the old policy gives value 0. The constant C is large when gamma is near 1, so the bound-maximizing steps are too small in practice.

## Key Points from Sources

- **cs234 Lecture 07**

## Related Concepts

- [[Majorize-Maximize]] (example of) — Maximizing a lower bound on the true objective
- [[KL Divergence]] (uses) — The penalty term
- [[PPO]] (prerequisite for) — Motivates the PPO penalty and clipping
- [[Policy Improvement]] (related to) — Approximate-setting analogue of tabular policy improvement
