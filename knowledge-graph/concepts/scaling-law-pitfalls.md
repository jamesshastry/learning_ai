---
aliases: []
tags: [scaling, failure-modes]
type: concept
first_seen: cs312/03
sources:
  - course: cs312
    lecture: "03"
    timestamps: ["35:15", "36:07", "36:51", "37:23", "38:42", "39:00"]
---
# Scaling Law Pitfalls

Ways a good-looking scaling fit can mislead: optimal hyperparameters change with scale and are estimated noisily, parameter and FLOP accounting choices (embedding lookups, non-embedding parameters) change the fit, and a big run can blow up despite a clean ladder. The Marin run fit perfectly then diverged, and published LR and batch-size scaling rules (DeepSeek, StepFun) disagree.

## Key Points from Sources

- **cs312 Lecture 03**

## Related Concepts

- [[Scaling Laws]] (contrasts with) — Predictability can look good until it does not
- [[Learning Rate and Batch Size Surface]] (related to) — Shifting optimal hyperparameters corrupt the fits
