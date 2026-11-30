---
aliases: []
tags: [mup, depth, alignment]
type: concept
first_seen: cs312/07
sources:
  - course: cs312
    lecture: "07"
    timestamps: ["04:07", "04:21", "04:36"]
---
# CompleteP

A depth parameterization that scales the residual branch by $1/r$, correcting for the fully aligned case where every block is a copy and contributions add linearly. It is the best choice for 1000 shared-parameter blocks, but its tiny multiplier makes embeddings dominate the residual RMS.

## Key Points from Sources

- **cs312 Lecture 07**

## Related Concepts

- [[Weight-Activation Alignment]] (uses) — Targets perfect correlation among block outputs
- [[Residual Branch RMS Ratio]] (related to) — Its small multiplier breaks the constant ratio via an embedding offset
