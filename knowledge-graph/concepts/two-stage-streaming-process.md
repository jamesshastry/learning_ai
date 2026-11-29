---
aliases: ["two-pass algorithm", "out-of-core processing"]
tags: [big-data, out-of-core]
type: concept
first_seen: scientific-computing/85
sources:
  - course: scientific-computing
    lecture: "85"
    timestamps: ["02:52", "03:35", "03:43"]
---
# Two-Stage Streaming Process

A procedure that passes through the data twice — once to estimate the column space and once to project into it — allowing computation on datasets larger than memory by reading in portions rather than holding all data at once.

## Key Points from Sources

- **scientific-computing Lecture 85**

## Related Concepts

- [[Randomized SVD]] (part of) — Describes the two passes that structure the randomized SVD algorithm.
