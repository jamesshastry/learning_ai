---
aliases: ["Sequential Revisions"]
tags: [inference, scaling]
type: concept
first_seen: cs329a/02
sources:
  - course: cs329a
    lecture: "02"
    timestamps: ["27:15", "33:08", "37:07"]
---
# Parallel vs Sequential Test-Time Scaling

Parallel scaling samples multiple independent answers and selects among them, while sequential scaling has the model iteratively revise its own answer. Combining both, with an ORM or PRM selecting, generally works better. The optimal ratio depends on difficulty, with more sequential compute favored on easy problems.

## Key Points from Sources

- **cs329a Lecture 02**

## Related Concepts

- [[Compute-Optimal Test-Time Scaling]] (part of) — The allocation question between the two
- [[Repeated Sampling]] (uses) — Parallel sampling is the parallel arm
