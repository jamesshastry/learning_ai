---
aliases: ["advantage-filtered RFT", "filtered imitation with advantages"]
tags: [offline-rl, llm-reasoning]
type: concept
first_seen: cs224r/10
sources:
  - course: cs224r
    lecture: "10"
    timestamps: ["44:28", "45:44", "51:04"]
---
# Advantage-Filtered Fine-Tuning

Keep a step (conditioned on its prefix) in the SFT dataset only if its advantage is high, regardless of whether it came from a correct or incorrect trace, and discard low-advantage steps. It resembles advantage-weighted regression with a hard filter instead of exp(A) weights and removed the test-error uptick seen with plain RFT.

## Key Points from Sources

- **cs224r Lecture 10**

## Related Concepts

- [[Rejection Fine-Tuning]] (contrasts with) — Filters on step advantage instead of final-answer correctness
- [[Step-Level Advantage]] (uses) — Filter criterion
