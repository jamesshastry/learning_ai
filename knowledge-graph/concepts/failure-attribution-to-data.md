---
aliases: []
tags: [data, training]
type: concept
first_seen: cs153/14
sources:
  - course: cs153
    lecture: "14"
    timestamps: ["22:19", "22:44", "23:01", "23:16", "23:44"]
---
# Failure Attribution to Data

Tracing a model failure back to its training data. Either the skill was missing from pre-training, or post-training did not refine it enough. Riachi also suggests trying middle stages and searching pre-training data, without hacking the eval.

## Key Points from Sources

- **cs153 Lecture 14**

## Related Concepts

- [[Pre-training]] (related to) — The model may have no idea about a task because it never saw it in pre-training.
- [[Post-Training]] (related to) — The other cause is post-training data that is not refined enough.
- [[Checking Data at the Model Input]] (enabled by) — Careful data checks at every stage make this tracing possible.
