---
aliases: ["cost-to-go"]
tags: [search, recurrence, definitions]
type: concept
first_seen: cs221/05
sources:
  - course: cs221
    lecture: "05"
    timestamps: ["21:48", "25:25", "28:22"]
  - course: cs221
    lecture: "06"
    timestamps: ["02:31", "03:54"]
---
# Future Cost

The cost of the minimum-cost solution from a given state to an end state, computed by the recurrence FutureCost(s) = min over successors of (step cost + FutureCost(next state)), with zero at an end state. Applied to the start state it gives the answer to the search problem. It is the formulation that generalizes to MDPs and games.

## Key Points from Sources

- **cs221 Lecture 05**
- **cs221 Lecture 06**

## Related Concepts

- [[Exhaustive Search]] (enables) — Exhaustive search implements the recurrence directly
- [[Dynamic Programming]] (enables) — Caching future costs avoids recomputation
- [[Dynamic Programming]] (component of) — DP caches future costs
- [[Heuristic Function]] (prerequisite for) — a heuristic approximates it
