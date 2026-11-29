---
aliases: ["base model readiness test", "trainability signal"]
tags: [post-training, rl, diagnostics, base-models]
type: concept
first_seen: own-your-intelligence-2026/03
sources:
  - course: own-your-intelligence-2026
    lecture: "03"
    timestamps: ["24:28", "24:47"]
---
# Pass@16 vs Pass@1 Heuristic

The diagnostic for whether a base model can learn from a dataset: if all 16 rolled-out trajectories fail, learning is largely hopeless; the ideal case is failing pass@1 while succeeding once or twice at pass@16, which provides the gradient the model can learn from.

## Key Points from Sources

- **own-your-intelligence-2026 Lecture 03**

## Related Concepts

- [[RL Environment]] (applied to) — determines whether a given environment is usable with a given base model
