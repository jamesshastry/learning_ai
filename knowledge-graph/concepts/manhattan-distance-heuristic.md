---
aliases: ["L1 Distance Heuristic"]
tags: [search, heuristics]
type: concept
first_seen: cs221/06
sources:
  - course: cs221
    lecture: "06"
    timestamps: ["59:04", "01:00:04"]
---
# Manhattan Distance Heuristic

On the grid problem, removing the walls gives a relaxed problem whose future cost has a closed form: the Manhattan distance to the end (8 from (0,0) to (4,4)). It is imperfect but favors states closer to the end.

## Key Points from Sources

- **cs221 Lecture 06**

## Related Concepts

- [[Problem Relaxation]] (example of) — relaxation with a closed-form solution
- [[A* Search]] (related to) — plugged in as h
