---
aliases: ["state distribution mismatch", "Input Distribution Shift", "Distribution Shift", "Off-Policy State Distribution"]
tags: [imitation-learning, distribution-shift, theory, generalization, off-policy]
type: concept
first_seen: cs224r/02
sources:
  - course: cs224r
    lecture: "02"
    timestamps: ["57:09", "57:40", "57:44"]
  - course: cs4756
    lecture: "04"
    timestamps: []
  - course: cs4756
    lecture: "09"
    timestamps: []
---
# Covariate Shift

When using a replay buffer, the states s_i in the buffer were collected under previous policies pi_old, not the current pi_theta. This means the policy gradient sum over buffered states is not an unbiased estimate of the true gradient under pi_theta. In practice this cannot be directly corrected, and is treated as training the policy over a wider state distribution than pi_theta alone would visit, which can improve generalization.

## Key Points from Sources

- **cs224r Lecture 02**
- **cs4756 Lecture 04**
- **cs4756 Lecture 09**

## Related Concepts

- [[Distribution Shift]] (example of) — A particular kind of shift
- [[Compounding Error]] (related to) — Source of compounding
- [[Distribution Shift]] (part of) — Covariate shift is one of three canonical types of distribution shift
- [[Replay Buffer]] (related to) — Replay buffer is the source of the state distribution mismatch
- [[Off-Policy Actor-Critic]] (related to) — Off-policy actor-critic must accept this mismatch for the value and policy updates
