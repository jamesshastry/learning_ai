---
aliases: ["RRF"]
tags: [retrieval, fusion]
type: concept
first_seen: cs329z/03
sources:
  - course: cs329z
    lecture: "03"
    timestamps: ["01:01:04", "01:01:17"]
---
# Reciprocal Rank Fusion

A rank-merging method that scores each document by the sum over retrievers of 1/(k + rank), with k = 60 on the slide. It merges positions instead of raw scores, which are not directly comparable, needs no per-corpus tuning and works with any number of retrievers.

## Key Points from Sources

- **cs329z Lecture 03**

## Related Concepts

- [[Hybrid Retrieval]] (component of) — Fusion step of hybrid search
