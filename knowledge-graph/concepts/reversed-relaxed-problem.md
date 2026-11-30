---
aliases: []
tags: [search, heuristics]
type: concept
first_seen: cs221/06
sources:
  - course: cs221
    lecture: "06"
    timestamps: ["01:09:35", "01:10:00"]
---
# Reversed Relaxed Problem

A relaxed problem with every edge reversed, so an edge A to B becomes B to A. Past costs in the reversed problem equal future costs in the original relaxed problem, letting UCS compute heuristic values when cycles prevent DP.

## Key Points from Sources

- **cs221 Lecture 06**

## Related Concepts

- [[Uniform Cost Search]] (uses) — runs UCS on the reverse
- [[Problem Relaxation]] (part of) — a way to compute relaxed future costs
