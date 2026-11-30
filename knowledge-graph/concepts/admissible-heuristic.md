---
aliases: ["Admissibility"]
tags: [search, heuristics]
type: concept
first_seen: cs221/06
sources:
  - course: cs221
    lecture: "06"
    timestamps: ["55:54", "56:07"]
---
# Admissible Heuristic

A heuristic that never overestimates, i.e. $h(s)\le\text{FutureCost}(s)$. It is implied by consistency and suffices for tree search, while graph search needs the stronger consistency.

## Key Points from Sources

- **cs221 Lecture 06**

## Related Concepts

- [[Consistent Heuristic]] (related to) — consistency is the stronger notion
