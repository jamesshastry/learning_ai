---
aliases: ["Heuristic"]
tags: [search, heuristics]
type: concept
first_seen: cs221/06
sources:
  - course: cs221
    lecture: "06"
    timestamps: ["33:46", "54:41"]
---
# Heuristic Function

A function $h(s)$ mapping states to numbers that approximates future cost. The larger it is (while staying valid), the fewer states A* explores; $h=0$ gives UCS and $h=\text{FutureCost}$ explores only the optimal path.

## Key Points from Sources

- **cs221 Lecture 06**

## Related Concepts

- [[Future Cost]] (related to) — approximates it
- [[Consistent Heuristic]] (prerequisite for) — must be consistent to be safe
- [[A* Search]] (component of) — provides the guidance
