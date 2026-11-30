---
aliases: ["massive sampling"]
tags: [sampling, test-time-compute, diversity]
type: concept
first_seen: cs329a/08
sources:
  - course: cs329a
    lecture: "08"
    timestamps: ["06:47", "21:18", "29:00"]
---
# Large-Scale Sampling

Repeated sampling at very large scale, up to a million programs per problem with randomized tags, ratings, and high temperature, to maximize the chance that a correct solution is among the samples. It only helps if diversity keeps growing with sample count, and it needs a selection stage.

## Key Points from Sources

- **cs329a Lecture 08**

## Related Concepts

- [[Test-Time Compute]] (example of) — Spends compute on parallel samples
- [[Pass@k]] (related to) — Coverage grows log-linearly with the sample budget
- [[Solution Clustering]] (prerequisite for) — Selection is needed since not all samples can be evaluated
