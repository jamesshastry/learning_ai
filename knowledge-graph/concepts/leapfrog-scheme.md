---
aliases: ["leapfrog 2-2", "leapfrog scheme", "leapfrog", "leapfrog 2 2", "leaprog 2", "leapfrog 22"]
tags: [time-stepping, wave-equations, leapfrog, wave-equation, stability, numerical-methods]
type: concept
first_seen: scientific-computing/50
sources:
  - course: scientific-computing
    lecture: "50"
    timestamps: ["05:44"]
  - course: scientific-computing
    lecture: "51"
    timestamps: ["07:52", "08:07"]
  - course: scientific-computing
    lecture: "52"
    timestamps: ["01:56", "02:41"]
  - course: scientific-computing
    lecture: "53"
    timestamps: ["01:24", "01:51"]
  - course: scientific-computing
    lecture: "54"
    timestamps: ["02:39", "05:44", "07:24", "10:55"]
---
# Leapfrog Scheme

A time-stepping scheme using a point in front and a point behind with center difference at the current time point; its amplification factor satisfies a quadratic equation and it is stable provided the CFL number is less than or equal to one.

## Key Points from Sources

- **scientific-computing Lecture 50**
- **scientific-computing Lecture 51**
- **scientific-computing Lecture 52**
- **scientific-computing Lecture 53**
- **scientific-computing Lecture 54**

## Related Concepts

- [[Center Difference Discretization]] (composes) — Built from center differences in both time and space.
- [[Leapfrog 24]] (related to) — Leapfrog 24 raises the spatial accuracy of this scheme to fourth order.
- [[CFL Condition]] (related to) — Its stability is conditional on the CFL number staying at or below one.
- [[Forward Euler with Center Difference]] (contrasts with) — Leapfrog handles waves where Euler fails, and vice versa.
- [[One-Way Wave Equation]] (related to) — Well suited to wave/advection behavior.
- [[Euler Method]] (contrasts with) — Leapfrog is stable for wave behavior where Euler is always unstable.
- [[One-Way Wave Equation]] (example of) — Used to march the one-way wave equation stably.
