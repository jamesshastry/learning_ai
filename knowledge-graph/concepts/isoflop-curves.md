---
aliases: ["iso-FLOP analysis", "compute-matched comparison"]
tags: [theory, optimization, training]
type: concept
first_seen: cs153/14
sources:
  - course: cs153
    lecture: "14"
    timestamps: ["47:31", "47:40", "47:54", "48:09"]
  - course: cs336
    lecture: "09"
    timestamps: ["35:00"]
---
# IsoFLOP Curves

Experimental methodology where, for each fixed FLOPs budget, model size is swept to find the minimum loss. The optimal points across budgets are then fit with a power law to predict the best model size for a target compute budget.

## Key Points from Sources

- **cs153 Lecture 14**
- **cs336 Lecture 09**

## Related Concepts

- [[Scaling Laws]] (related to) — You also need the trend across sizes and FLOP budgets.
- [[Benchmark]] (uses) — The test asks how much the benchmarks you care about improve.
- [[Compute-Optimal Training]] (enables) — IsoFLOP is the experimental method behind Chinchilla scaling laws
