---
aliases: []
tags: [information-theory, data]
type: concept
first_seen: cs312/17
sources:
  - course: cs312
    lecture: "17"
    timestamps: []
---
# Data Processing Inequality

For a deterministic transformation X' = f(X), I(Y,X') <= I(Y,X), where I(Y,X) = H(Y) - H(Y|X). Processing cannot add information. Augmentation still helps in practice, which suggests models are not optimal compressors of real data.

## Key Points from Sources

- **cs312 Lecture 17**

## Related Concepts

- [[Data Augmentation]] (contrasts with) — Augmentation helps despite the inequality
