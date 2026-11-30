---
aliases: ["Reduced Costs"]
tags: [search, heuristics]
type: concept
first_seen: cs221/06
sources:
  - course: cs221
    lecture: "06"
    timestamps: ["34:45", "50:21", "51:13"]
---
# Modified Edge Costs

The costs $\text{Cost}(s,a)+h(s')-h(s)$ used by A*. They penalize moving away from the end state, and summed along any start-to-end path they telescope to the original cost minus $h(\text{start})$, so optimal paths are preserved.

## Key Points from Sources

- **cs221 Lecture 06**

## Related Concepts

- [[A* Search]] (component of) — defines the modified problem
- [[Consistent Heuristic]] (related to) — consistency means these are non-negative
