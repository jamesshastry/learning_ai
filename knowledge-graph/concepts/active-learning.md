---
aliases: ["Active Machine Learning"]
tags: [training, data, optimization]
type: concept
first_seen: cs153/15
sources:
  - course: cs153
    lecture: "15"
    timestamps: ["17:48", "18:28", "18:35", "29:31", "32:56"]
---
# Active Learning

Choosing new examples on purpose so a model learns where it is weak. In this lab, the existing model predicts each day of experiments. The team then pushes into what it does not know and expands generalization bit by bit.

## Key Points from Sources

- **cs153 Lecture 15**

## Related Concepts

- [[Bayesian Optimization]] (contrasts with) — The speakers trust active learning here, but not Bayesian optimization.
- [[Sample Efficiency]] (enables) — Well chosen experiments matter when physical samples are scarce.
- [[Autonomous Discovery Loop]] (component of) — Active learning decides which experiments the loop runs next.
