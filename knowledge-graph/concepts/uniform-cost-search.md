---
aliases: ["UCS", "Dijkstra's Algorithm"]
tags: [search, algorithms]
type: concept
first_seen: cs221/06
sources:
  - course: cs221
    lecture: "06"
    timestamps: ["06:10", "07:02", "29:11"]
---
# Uniform Cost Search

An exact search algorithm that allows cycles but requires non-negative costs. It computes past costs and processes states in order of increasing past cost using a priority queue over a frontier. The first end state popped has the minimum-cost solution.

## Key Points from Sources

- **cs221 Lecture 06**

## Related Concepts

- [[Past Cost]] (uses) — orders states by increasing past cost
- [[Priority Queue]] (uses) — finds the minimum-priority frontier state
- [[Frontier and Explored Set]] (uses) — maintains the three-bucket partition
- [[Dynamic Programming]] (contrasts with) — UCS handles cycles; DP needs an acyclic graph
- [[A* Search]] (prerequisite for) — A* is UCS on modified costs
