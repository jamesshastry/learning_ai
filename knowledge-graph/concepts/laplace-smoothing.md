---
aliases: ["add-lambda smoothing", "additive smoothing"]
tags: [learning, regularization]
type: concept
first_seen: cs221/14
sources:
  - course: cs221
    lecture: "14"
    timestamps: ["59:33", "01:01:03", "01:03:08", "01:04:19"]
---
# Laplace Smoothing

Add a pseudocount lambda to every count before normalizing, as if each outcome had been seen lambda extra times. It prevents zero probabilities, recovers maximum likelihood as lambda goes to 0, tends to uniform as lambda grows, and washes out as data increases. Typical values are 1 or 0.1.

## Key Points from Sources

- **cs221 Lecture 14**

## Related Concepts

- [[Overfitting]] (related to) — Smoothing counteracts overfitting to few samples
- [[Count and Normalize]] (uses) — Pseudocounts seed the counts
