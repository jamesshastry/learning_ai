---
aliases: ["composite trapezoidal rule", "composite quadrature"]
tags: [composite-rules, numerical-integration]
type: concept
first_seen: scientific-computing/16
sources:
  - course: scientific-computing
    lecture: "16"
    timestamps: ["07:35", "07:56"]
---
# Composite Rule

A quadrature formula extended over the whole domain A to B that collapses shared interior points; for the trapezoid it becomes H/2 times the endpoints plus twice all interior points, running about twice as fast.

## Key Points from Sources

- **scientific-computing Lecture 16**

## Related Concepts

- [[Trapezoidal Rule]] (composes) — Formed by summing and combining per-cell trapezoids across the domain.
- [[Recursive Refinement]] (prerequisite for) — Recursive refinement reuses and extends a composite computation.
