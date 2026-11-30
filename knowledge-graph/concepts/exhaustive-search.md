---
aliases: ["backtracking search", "brute-force search"]
tags: [search, exact-search]
type: concept
first_seen: cs221/05
sources:
  - course: cs221
    lecture: "05"
    timestamps: ["21:04", "31:51", "32:30", "33:12"]
---
# Exhaustive Search

Computes the minimum-cost solution by recursively trying every action sequence via the future-cost recurrence. Its time is worst-case exponential because it revisits states, while memory is linear in the solution length (the recursion stack). It assumes there are no cycles, since otherwise the recursion never terminates.

## Key Points from Sources

- **cs221 Lecture 05**

## Related Concepts

- [[Future Cost]] (uses) — Implements the min-recurrence recursively
- [[Dynamic Programming]] (prerequisite for) — DP is exhaustive search plus a cache
