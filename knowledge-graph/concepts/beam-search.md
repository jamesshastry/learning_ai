---
aliases: ["beam decoding"]
tags: [search, approximate-search]
type: concept
first_seen: cs221/05
sources:
  - course: cs221
    lecture: "05"
    timestamps: ["58:59", "1:04:51", "1:10:00"]
---
# Beam Search

An approximate search that keeps the beam_width cheapest partial solutions, expands each by all successors, re-sorts by cost so far and prunes back to the beam width. It is deterministic and also yields approximate second-best and later solutions. Width one is greedy search and infinite width is exhaustive search.

## Key Points from Sources

- **cs221 Lecture 05**

## Related Concepts

- [[Greedy Search]] (related to) — Beam width one
- [[Exhaustive Search]] (related to) — Infinite beam width recovers it, with exponential memory
