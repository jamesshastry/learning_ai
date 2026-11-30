---
aliases: ["Relaxed Problem"]
tags: [search, heuristics]
type: concept
first_seen: cs221/06
sources:
  - course: cs221
    lecture: "06"
    timestamps: ["57:50", "01:14:43", "01:15:47"]
---
# Problem Relaxation

A modified search problem with the same states, actions and successors but costs that are lower or equal, often by dropping constraints (infinite cost becoming finite). Using its future cost as $h$ is automatically consistent, and it is useful when structured: closed form, fewer states, or independent subproblems.

## Key Points from Sources

- **cs221 Lecture 06**

## Related Concepts

- [[Consistent Heuristic]] (enables) — relaxed future cost is consistent
- [[Heuristic Function]] (enables) — recipe for constructing h
- [[Manhattan Distance Heuristic]] (example of) — wall removal on the grid
