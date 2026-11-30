---
aliases: ["High-Confidence Policy Improvement"]
tags: [offline-rl, safety]
type: concept
first_seen: cs234/10
sources:
  - course: cs234
    lecture: "10"
    timestamps: ["1:19:05", "1:19:09"]
---
# Safe Batch Policy Improvement

Offline policy learning with constraints on future behavior: compute generalization bounds on each constraint for each candidate policy, keep those safe with desired confidence, and return the best safe one or no solution. Demonstrated for insulin dosing with a hypoglycemia constraint.

## Key Points from Sources

- **cs234 Lecture 10**

## Related Concepts

- [[Safe Exploration]] (related to) — Safety under uncertainty
- [[Batch Policy Evaluation]] (uses) — Needs high-confidence evaluation
