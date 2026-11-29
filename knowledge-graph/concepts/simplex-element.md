---
aliases: ["simplex algorithm", "simplex method", "linear element", "simplex"]
tags: [simplex-method, optimization, simplex-elements, interpolation, finite-elements, simplex]
type: concept
first_seen: scientific-computing/26
sources:
  - course: scientific-computing
    lecture: "26"
    timestamps: ["00:33", "11:08"]
  - course: scientific-computing
    lecture: "62"
    timestamps: ["13:25", "15:31", "16:43"]
  - course: scientific-computing
    lecture: "63"
    timestamps: ["04:12", "10:31"]
---
# Simplex Element

The Simplex method is the underlying algorithm of a linear program that walks from one feasible solution to another while improving the objective function, progressively marching to the optimal basic feasible solution.

## Key Points from Sources

- **scientific-computing Lecture 26**
- **scientific-computing Lecture 62**
- **scientific-computing Lecture 63**

## Related Concepts

- [[Linear Programming]] (part of) — It is the algorithm that actually solves the linear program.
- [[Basic Feasible Solution]] (related to) — It moves from one basic feasible solution to the next.
- [[Finite Element Method]] (example of) — The simplex is the simplest type of finite element.
- [[Complex Element]] (contrasts with) — Complex elements use higher-order polynomials at greater cost than simplex.
- [[Weak Form]] (prerequisite for) — The weak form (one derivative) is required to use simplex elements on second-order PDEs.
- [[Finite Element Method]] (part of) — A specific, simplest choice of element within FEM.
