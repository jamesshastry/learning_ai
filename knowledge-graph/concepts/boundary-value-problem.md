---
aliases: ["BVP", "boundary value problems", "boundary conditions"]
tags: [boundary-value-problems, differential-equations, boundary-value-problem]
type: concept
first_seen: scientific-computing/38
sources:
  - course: scientific-computing
    lecture: "38"
    timestamps: ["00:10", "02:07"]
  - course: scientific-computing
    lecture: "39"
    timestamps: ["01:26", "02:50"]
  - course: scientific-computing
    lecture: "40"
    timestamps: ["01:09", "01:46"]
  - course: scientific-computing
    lecture: "41"
    timestamps: ["00:54", "01:01"]
---
# Boundary Value Problem

A differential equation problem whose constraints are specified at two ends of a domain rather than as initial conditions, here x1 equals zero at both x equals 1 and x equals minus 1.

## Key Points from Sources

- **scientific-computing Lecture 38**
- **scientific-computing Lecture 39**
- **scientific-computing Lecture 40**
- **scientific-computing Lecture 41**

## Related Concepts

- [[Initial Value Problem]] (contrasts with) — A BVP specifies conditions at two boundaries instead of one initial condition.
- [[Shooting Method]] (related to) — The shooting method is a classic technique for solving BVPs numerically.
- [[First-Order System]] (related to) — The second-order BVP is rewritten as a first-order system before solving.
- [[Direct Solve]] (related to) — A BVP can be discretized and solved directly as a linear system.
- [[solve_bvp]] (related to) — solve_bvp is the SciPy routine used to solve boundary value problems.
- [[First-Order System Reformulation]] (prerequisite for) — A BVP must first be rewritten as a first-order system before solving.
