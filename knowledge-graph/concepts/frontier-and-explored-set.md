---
aliases: ["Explored, Frontier, Unexplored"]
tags: [search, data-structures]
type: concept
first_seen: cs221/06
sources:
  - course: cs221
    lecture: "06"
    timestamps: ["07:43", "11:01"]
---
# Frontier and Explored Set

UCS partitions states into explored (minimum cost path already found), frontier (seen but the best path is still being determined) and unexplored. Each step moves the minimum-priority frontier state into explored and updates its successors.

## Key Points from Sources

- **cs221 Lecture 06**

## Related Concepts

- [[Priority Queue]] (uses) — frontier is stored as a priority queue
- [[Uniform Cost Search]] (part of) — core bookkeeping of UCS
