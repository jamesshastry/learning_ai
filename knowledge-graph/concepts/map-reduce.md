---
aliases: ["MapReduce"]
tags: [data-science, representation, distributed-computing]
type: concept
first_seen: cs347/11
sources:
  - course: cs347
    lecture: "11"
    timestamps: []
---
# Map-Reduce

A representation for processing data too large for one machine, from Dean and Ghemawat (2008). A Map phase runs a simple function in parallel over every item (for example counting occurrences of "HCI" per web page), and a Reduce phase aggregates the outputs, here by summing.

## Key Points from Sources

- **cs347 Lecture 11**

## Related Concepts

- [[Problem Representation]] (example of) — Reframes big-data counting as parallel map plus aggregation
