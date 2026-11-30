---
aliases: []
tags: [search, exact-search, optimization, algorithms]
type: concept
first_seen: cs221/05
sources:
  - course: cs221
    lecture: "05"
    timestamps: ["38:35", "39:26", "44:43", "46:11"]
  - course: cs221
    lecture: "06"
    timestamps: ["03:29", "04:41"]
---
# Dynamic Programming

Exhaustive search plus caching: store the best solution for each state and return it when the state is seen again. The name comes from Richard Bellman, with dynamic meaning sequential decisions over time and programming meaning optimization. It needs the states to fit in memory and pays off when many paths reach the same state.

## Key Points from Sources

- **cs221 Lecture 05**
- **cs221 Lecture 06**

## Related Concepts

- [[Exhaustive Search]] (related to) — Same recurrence with a cache
- [[Memoization]] (uses) — Caching is the only difference from exhaustive search
- [[Bellman Equation]] (related to) — Bellman introduced the term and the optimality recurrence
- [[Future Cost]] (uses) — computes future cost per state
- [[Uniform Cost Search]] (contrasts with) — UCS replaces topological order with past-cost order
- [[Backpropagation]] (related to) — both compute from the end backward
