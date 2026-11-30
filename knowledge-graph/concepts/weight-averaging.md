---
aliases: ["Weight Interpolation"]
tags: [weight-averaging, fine-tuning, optimization, averaging]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: []
  - course: cs312
    lecture: "10"
    timestamps: []
---
# Weight Averaging

Averaging the parameters of models in one basin yields a point closer to the basin bottom, often better than either endpoint. It works for a fine-tune with its initialization (WiSE-FT), across fine-tuning seeds, and across forked pre-training runs, but not across independent pre-training runs.

## Key Points from Sources

- **cs312 Lecture 08**
- **cs312 Lecture 10**

## Related Concepts

- [[Model Soups]] (composes) — Averaging many fine-tunes
- [[Polyak Averaging]] (related to) — Within-run counterpart; WiSE-FT suggests the benefits differ
- [[Mode Connectivity]] (prerequisite for) — Needs a shared basin
- [[Linear Mode Connectivity]] (prerequisite for) — Needs connected endpoints
- [[Exponential Moving Average of Weights]] (related to) — Both average weights to imitate LR decay
