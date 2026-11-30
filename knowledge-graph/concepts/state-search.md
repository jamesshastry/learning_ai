---
aliases: []
tags: [search, modeling]
type: concept
first_seen: cs221/05
sources:
  - course: cs221
    lecture: "05"
    timestamps: ["15:25", "16:20", "17:18"]
---
# State (Search)

The information needed to evaluate future actions, costs and successors. In the travel example it grows from the location to the location plus tickets left to also whether the last action was a tram. Keeping it small matters because dynamic programming scales with the number of states.

## Key Points from Sources

- **cs221 Lecture 05**

## Related Concepts

- [[Search Problem]] (component of) — Start state, successors and end test are all expressed over states
- [[Dynamic Programming]] (related to) — Cost of DP scales with the number of states
