---
aliases: ["Euler formula", "oiler scheme", "forward Euler", "oiler stepping", "explicit Euler", "oiler method", "euler step"]
tags: [euler-method, time-stepping, euler, stability]
type: concept
first_seen: scientific-computing/34
sources:
  - course: scientific-computing
    lecture: "34"
    timestamps: ["07:03", "07:31", "18:55"]
  - course: scientific-computing
    lecture: "35"
    timestamps: ["04:08"]
  - course: scientific-computing
    lecture: "36"
    timestamps: ["03:16", "13:25"]
  - course: scientific-computing
    lecture: "52"
    timestamps: ["04:32", "04:45"]
  - course: scientific-computing
    lecture: "54"
    timestamps: ["02:39", "03:01", "06:14", "08:46"]
---
# Euler Method

The Euler method is the oldest one-step time-stepping scheme, computing the future value as y(n+1) = y(n) + delta_t * f(t_n, y_n) and iterating this map forward; it has error of order delta t squared and can be unstable.

## Key Points from Sources

- **scientific-computing Lecture 34**
- **scientific-computing Lecture 35**
- **scientific-computing Lecture 36**
- **scientific-computing Lecture 52**
- **scientific-computing Lecture 54**

## Related Concepts

- [[Time-Stepping Scheme]] (example of) — It is the simplest and most classic time-stepping scheme.
- [[Runge-Kutta Method]] (contrasts with) — Runge-Kutta uses higher-order Taylor terms for much better accuracy than Euler.
- [[Adams Methods]] (example of) — A degree-1 (constant) Adams approximation reproduces Euler's formula exactly.
- [[Implicit Scheme]] (contrasts with) — Standard (forward) Euler is explicit, whereas the future-point version is implicit.
- [[Taylor Series Expansion]] (example of) — Derived by rearranging a Taylor expansion and dropping the remainder.
- [[Backward Euler]] (contrasts with) — Backward Euler evaluates f at the future time, giving far larger stability.
- [[Diffusion Equation]] (related to) — Its stability limit of one half applies to the heat equation.
- [[Leapfrog Scheme]] (contrasts with) — Euler suits diffusion while leapfrog suits wave behavior.
- [[Heat Equation]] (example of) — Stable on the heat equation for CFL at or below one-half.
