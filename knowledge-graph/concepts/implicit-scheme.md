---
aliases: ["implicit formulation", "implicit method", "implicit Euler", "implicit scheme", "implicit schemes", "predictor-corrector schemes"]
tags: [implicit-schemes, stability, time-stepping, numerical-methods]
type: concept
first_seen: scientific-computing/35
sources:
  - course: scientific-computing
    lecture: "35"
    timestamps: ["07:37", "07:46"]
  - course: scientific-computing
    lecture: "36"
    timestamps: ["16:55", "17:48"]
  - course: scientific-computing
    lecture: "51"
    timestamps: ["07:11"]
  - course: scientific-computing
    lecture: "52"
    timestamps: ["08:07", "08:22"]
---
# Implicit Scheme

A class of time-stepping schemes that almost always have better CFL conditioning than explicit schemes, allowing much larger time steps and helping to overcome CFL restrictions on large-scale problems.

## Key Points from Sources

- **scientific-computing Lecture 35**
- **scientific-computing Lecture 36**
- **scientific-computing Lecture 51**
- **scientific-computing Lecture 52**

## Related Concepts

- [[Predictor-Corrector Method]] (related to) — Predictor-corrector methods sidestep implicitness by supplying a predicted future value.
- [[Euler Scheme]] (contrasts with) — Trades higher per-step cost for far greater stability than forward Euler.
- [[Stability Region]] (related to) — Its stability condition |1/(1 - lambda*delta t)| < 1 excludes only a small ball.
- [[Numerical Stability]] (related to) — Implicit schemes are favored because they frequently deliver strong stability.
- [[CFL Condition]] (related to) — Better CFL conditioning lets implicit schemes take bigger time steps.
- [[Euler Method]] (contrasts with) — Offers better conditioning than explicit methods like Euler.
