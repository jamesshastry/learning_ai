---
aliases: ["Inverse Propensity Weighting"]
tags: [off-policy, estimation, offline-rl, variance]
type: concept
first_seen: cs234/10
sources:
  - course: cs234
    lecture: "10"
    timestamps: ["38:02", "41:05", "59:03", "1:02:35"]
  - course: cs312
    lecture: "19"
    timestamps: []
---
# Importance Sampling

Estimate an expectation under distribution $p$ using samples from $q$ by weighting each sample with $p(x)/q(x)$. For RL it weights each trajectory by the product of policy ratios, the transition terms cancel, and it is unbiased with no Markov assumption, given coverage and no hidden confounding.

## Key Points from Sources

- **cs234 Lecture 10**
- **cs312 Lecture 19**

## Related Concepts

- [[Importance Sampling Ratio]] (related to) — The per-sample weight
- [[Monte Carlo Policy Evaluation]] (related to) — Monte Carlo corrected for distribution mismatch
- [[PPO]] (prerequisite for) — PPO clips the same ratio
- [[Score Centering]] (contrasts with) — Unbiased but high variance
