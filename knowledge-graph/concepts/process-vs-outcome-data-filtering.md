---
aliases: []
tags: [data-filtering, synthetic-data, training]
type: concept
first_seen: cs329a/05
sources:
  - course: cs329a
    lecture: "05"
    timestamps: ["57:31", "1:07:00", "1:12:50"]
---
# Process vs Outcome Data Filtering

Two ways to select synthetic trajectories: process filtering keeps those where the judge approved the steps, and outcome filtering keeps those with correct final answers. In SWiRL, process-only filtering worked best for RL, while SFT needed both because it imitates trajectories.

## Key Points from Sources

- **cs329a Lecture 05**

## Related Concepts

- [[SWiRL]] (component of) — Data-selection finding
- [[Supervised Fine-Tuning]] (contrasts with) — SFT needs both filters; RL does better with process only
