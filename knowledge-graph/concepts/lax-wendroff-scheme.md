---
aliases: ["lax windruff", "Lax Wendroff"]
tags: [time-stepping, stability]
type: concept
first_seen: scientific-computing/50
sources:
  - course: scientific-computing
    lecture: "50"
    timestamps: ["09:47"]
---
# Lax-Wendroff Scheme

An explicit scheme derived from a Taylor expansion of the solution one step into the future, substituting the PDE relations for the time derivatives; it adds a bit of artificial diffusion that improves stability and carries lambda and lambda^2.

## Key Points from Sources

- **scientific-computing Lecture 50**

## Related Concepts

- [[CFL Condition]] (related to) — The scheme contains both the CFL number and its square.
- [[Numerical Stability]] (related to) — Its artificial diffusion stabilizes the stepping.
