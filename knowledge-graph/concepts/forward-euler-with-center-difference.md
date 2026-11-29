---
aliases: ["forward Euler scheme", "forward oiler center difference", "forward Euler", "forward oiler"]
tags: [forward-euler, wave-equation, numerical-methods]
type: concept
first_seen: scientific-computing/51
sources:
  - course: scientific-computing
    lecture: "51"
    timestamps: ["03:37", "05:56"]
  - course: scientific-computing
    lecture: "53"
    timestamps: ["01:09", "01:43"]
---
# Forward Euler with Center Difference

An explicit discretization of the one-way wave equation using forward Euler in time and center difference in space whose amplification factor always exceeds one, making it unconditionally unstable for wave equations.

## Key Points from Sources

- **scientific-computing Lecture 51**
- **scientific-computing Lecture 53**

## Related Concepts

- [[Backward Euler Scheme]] (contrasts with) — Forward Euler is always unstable whereas backward Euler is always stable.
- [[von Neumann Analysis]] (example of) — Its instability is demonstrated by computing G via von Neumann analysis.
- [[Leapfrog Scheme]] (contrasts with) — Euler handles diffusion where leapfrog fails, and vice versa.
- [[Diffusion Equation]] (related to) — Well suited to diffusion behavior.
