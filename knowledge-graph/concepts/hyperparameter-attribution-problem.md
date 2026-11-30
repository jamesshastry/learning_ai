---
aliases: []
tags: [experimental-methodology, hyperparameters]
type: concept
first_seen: cs312/03
sources:
  - course: cs312
    lecture: "03"
    timestamps: ["06:12", "06:42", "07:03"]
---
# Hyperparameter Attribution Problem

An experiment bundles many hyperparameter and design choices but returns a single outcome. If a run fails, we learn only that at least one choice was bad, not which. Confident attribution requires well-tuned baselines and only one differing idea.

## Key Points from Sources

- **cs312 Lecture 03**

## Related Concepts

- [[Hyperparameter Tuning]] (related to) — Tuning reduces the confounders that block attribution
- [[Known-Good Controls]] (related to) — Matched controls and one change at a time are the practical remedy
