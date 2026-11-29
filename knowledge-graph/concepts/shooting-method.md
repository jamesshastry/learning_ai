---
aliases: ["shooting", "shooting routine"]
tags: [shooting-method, boundary-value-problems, boundary-value-problem, shooting]
type: concept
first_seen: scientific-computing/38
sources:
  - course: scientific-computing
    lecture: "38"
    timestamps: ["00:35", "03:26", "07:55"]
  - course: scientific-computing
    lecture: "39"
    timestamps: ["00:07", "18:53"]
  - course: scientific-computing
    lecture: "40"
    timestamps: ["00:08", "10:20"]
---
# Shooting Method

A numerical technique for boundary value problems that launches an integration from one boundary and iteratively adjusts a parameter until the trajectory lands on the target boundary condition on the other side.

## Key Points from Sources

- **scientific-computing Lecture 38**
- **scientific-computing Lecture 39**
- **scientific-computing Lecture 40**

## Related Concepts

- [[Boundary Value Problem]] (related to) — Converts a BVP into a solvable initial value problem by guessing a launch angle.
- [[Bisection Method]] (composes) — Uses bisection to iteratively refine the guessed launch angle.
- [[Eigenvalue Problem]] (example of) — Here the shooting method is adapted to find eigenvalues rather than a launch angle.
- [[Direct Solve]] (contrasts with) — Marches across with steppers rather than solving one global system.
