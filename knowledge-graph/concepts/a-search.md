---
aliases: ["A-star"]
tags: [search, algorithms]
type: concept
first_seen: cs221/06
sources:
  - course: cs221
    lecture: "06"
    timestamps: ["30:51", "34:33", "42:22"]
---
# A* Search

UCS run on modified costs $\text{Cost}(s,a)+h(\text{Succ}(s,a))-h(s)$ for a heuristic $h$. With a consistent heuristic it still returns the minimum cost path but explores far fewer states by being drawn toward the end state.

## Key Points from Sources

- **cs221 Lecture 06**

## Related Concepts

- [[Uniform Cost Search]] (uses) — A* calls UCS on a modified problem
- [[Heuristic Function]] (uses) — requires h(s)
- [[Modified Edge Costs]] (uses) — the re-weighted problem it solves
- [[Consistent Heuristic]] (uses) — needed for correctness
