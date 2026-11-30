---
aliases: []
tags: [scaling, evaluation]
type: concept
first_seen: cs312/04
sources:
  - course: cs312
    lecture: "04"
    timestamps: ["25:05", "26:15", "27:29"]
---
# Scaling Ladder Extrapolation

Fitting loss-vs-size laws on small models (d4-d9) and extrapolating to larger ones (to d16) to compare recipes. The fits ranked recipes correctly, for example dropout becomes better at scale, but exact values were imperfect. A fit on all points always looks good, so extrapolation is the real test.

## Key Points from Sources

- **cs312 Lecture 04**

## Related Concepts

- [[Scaling Laws]] (uses) — The fitted power-law trends
- [[QK Norm]] (related to) — Removing it breaks d9's gain
