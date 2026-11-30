---
aliases: ["Consistency"]
tags: [search, heuristics]
type: concept
first_seen: cs221/06
sources:
  - course: cs221
    lecture: "06"
    timestamps: ["46:15", "47:23", "52:55"]
---
# Consistent Heuristic

A heuristic is consistent when all modified edge costs $\text{Cost}(s,a)+h(s')-h(s)$ are non-negative and $h(\text{end})=0$. This is necessary and sufficient for A* with UCS to return a minimum cost path.

## Key Points from Sources

- **cs221 Lecture 06**

## Related Concepts

- [[Admissible Heuristic]] (prerequisite for) — consistency implies admissibility
- [[A* Search]] (enables) — guarantees correctness
- [[Problem Relaxation]] (related to) — relaxed future costs are consistent
