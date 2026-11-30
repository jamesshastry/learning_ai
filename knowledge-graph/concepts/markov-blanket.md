---
aliases: []
tags: [graphical-models, sampling]
type: concept
first_seen: cs221/13
sources:
  - course: cs221
    lecture: "13"
    timestamps: ["39:32", "43:22", "43:31", "45:15", "48:42"]
---
# Markov Blanket

The set of variables needed to resample a node in Gibbs sampling, namely its parents and children (including co-parents, since a child's local conditional treats its parents as a unit). Factors outside the blanket cancel in the normalized conditional. Per-evaluation cost drops from the number of variables to the blanket size.

## Key Points from Sources

- **cs221 Lecture 13**

## Related Concepts

- [[Gibbs Sampling]] (enables) — Speeds up each update without changing the result
- [[Bayesian Network]] (component of) — Defined by the graph structure
