---
aliases: ["Hard and Soft Step Estimates", "Rollout-Based Step Labeling"]
tags: [process-supervision, annotation]
type: concept
first_seen: cs329a/03
sources:
  - course: cs329a
    lecture: "03"
    timestamps: ["39:11", "39:35", "40:38"]
---
# Monte Carlo Step Annotation

Labels a reasoning step by sampling N continuations from it and checking the final answers. The hard estimate marks the step correct if any continuation succeeds, and the soft estimate uses the fraction that succeed. It gives no signal on hard problems and can mislabel wrong steps in lucky trajectories.

## Key Points from Sources

- **cs329a Lecture 03**

## Related Concepts

- [[Math-Shepherd]] (component of) — The labeling mechanism of Math-Shepherd
- [[Process Reward Model]] (enables) — Replaces human step annotation
