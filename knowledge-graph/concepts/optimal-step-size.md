---
aliases: ["optimal delta t", "error minimization", "minimum delta t"]
tags: [step-size, error-minimization, round-off-error, time-stepping]
type: concept
first_seen: scientific-computing/15
sources:
  - course: scientific-computing
    lecture: "15"
    timestamps: ["19:11", "19:52"]
  - course: scientific-computing
    lecture: "36"
    timestamps: ["11:47"]
---
# Optimal Step Size

The step size Δt that minimizes total error by balancing truncation error (∝ Δt²) and roundoff error (∝ 1/Δt); with ~16-digit precision it is around 10⁻⁵, below which error increases again.

## Key Points from Sources

- **scientific-computing Lecture 15**
- **scientific-computing Lecture 36**

## Related Concepts

- [[Roundoff Error]] (related to) — Its existence stems from roundoff growing as Δt becomes small.
- [[Truncation Error]] (related to) — Found by balancing truncation against roundoff and minimizing the total.
- [[Round-off Error]] (related to) — It exists because round-off error grows as delta t shrinks.
