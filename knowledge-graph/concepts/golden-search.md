---
aliases: ["golden section search"]
tags: [derivative-free, golden-search]
type: concept
first_seen: scientific-computing/23
sources:
  - course: scientific-computing
    lecture: "23"
    timestamps: ["05:15", "09:57"]
---
# Golden Search

A derivative-free interval method that shrinks a search interval using two overlapping subintervals whose reduction factor is the golden ratio (~0.618), choosing which to keep via an if-statement comparing function values.

## Key Points from Sources

- **scientific-computing Lecture 23**

## Related Concepts

- [[Bisection Method]] (related to) — Similar to bisection but uses overlapping rather than disjoint intervals.
- [[Golden Ratio]] (composes) — Uses the golden ratio as its interval reduction factor.
