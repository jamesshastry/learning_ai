---
aliases: ["random sampling planner"]
tags: [planning, sampling]
type: concept
first_seen: cs224r/11
sources:
  - course: cs224r
    lecture: "11"
    timestamps: ["34:38", "46:47"]
---
# Random Shooting

Sample many candidate action sequences from a fixed distribution, evaluate each in the model, and execute the sequence with the highest predicted reward. Its weakness is that the fixed distribution may be poor, so it fails on hard tasks where iterative refinement is needed.

## Key Points from Sources

- **cs224r Lecture 11**

## Related Concepts

- [[Cross-Entropy Method]] (contrasts with) — CEM iteratively improves the sampling distribution
