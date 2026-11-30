---
aliases: ["CFL condition", "Courant-Friedrichs-Lewy number", "lambda", "CFL number", "Courant-Friedrichs-Lewy condition", "stability condition", "CFL conditioning", "CFL Stability of Schemes"]
tags: [stability, cfl-condition, cfl-stability, numerical-methods, time-stepping, finite-difference, numerical-stiffness]
type: concept
first_seen: scientific-computing/50
sources:
  - course: scientific-computing
    lecture: "50"
    timestamps: ["03:17"]
  - course: scientific-computing
    lecture: "51"
    timestamps: ["00:23", "08:23"]
  - course: scientific-computing
    lecture: "52"
    timestamps: ["00:16", "02:46", "05:07"]
  - course: scientific-computing
    lecture: "53"
    timestamps: ["01:12", "01:24", "01:40"]
  - course: scientific-computing
    lecture: "54"
    timestamps: ["00:31", "02:39", "05:23", "08:03"]
  - course: scientific-computing
    lecture: "58"
    timestamps: ["03:12"]
---
# CFL Condition

Whether a time-stepping scheme remains stable depends on the CFL number lambda; forward Euler is stable for diffusion (lambda ≤ 1/2) but unstable for waves, while leapfrog is stable for waves (lambda ≤ 1) but unstable for diffusion.

## Key Points from Sources

- **scientific-computing Lecture 50**
- **scientific-computing Lecture 51**
- **scientific-computing Lecture 52**
- **scientific-computing Lecture 53**
- **scientific-computing Lecture 54**
- **scientific-computing Lecture 58**

## Related Concepts

- [[Numerical Stability]] (prerequisite for) — Its value governs whether a scheme remains stable.
- [[One-Way Wave Equation]] (related to) — Emerges from discretizing the one-way wave equation.
- [[Leapfrog Scheme]] (related to) — Leapfrog is stable only when the CFL number is less than or equal to one.
- [[Numerical Stiffness]] (related to) — The exponent on delta x in the CFL number is what drives stiffness.
- [[Forward Euler with Center Difference]] (related to) — Forward Euler's stability is limited to diffusion behavior.
- [[Leapfrog Scheme]] (prerequisite for) — Leapfrog on the one-way wave equation is stable only for CFL less than or equal to one.
- [[Euler Method]] (prerequisite for) — Euler on the heat equation is stable only for CFL less than or equal to one-half.
- [[Convergence Study]] (related to) — When the CFL cannot be computed explicitly, a convergence study confirms stability.
- [[Numerical Stiffness]] (example of) — A finite-difference manifestation of numerical stiffness.
