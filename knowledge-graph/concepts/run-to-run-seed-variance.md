---
aliases: ["seed variance", "run-to-run variance"]
tags: [noise, experiment-design, evaluation]
type: concept
first_seen: cs312/04
sources:
  - course: cs312
    lecture: "04"
    timestamps: ["01:41", "04:07", "06:44"]
---
# Run-to-Run Seed Variance

The standard deviation of final validation loss across training runs that differ only by random seed, about 0.003 in the course setup. It is roughly the same when varying the init seed, the data seed, or both, so variances do not add. Differences near this level are not significant, while differences near 0.02 likely are.

## Key Points from Sources

- **cs312 Lecture 04**

## Related Concepts

- [[Initialization Perturbation Sensitivity]] (related to) — One small perturbation already yields much of the spread
- [[Training Loss Jitter]] (contrasts with) — Validation run-to-run noise is far smaller than train-loss jitter
