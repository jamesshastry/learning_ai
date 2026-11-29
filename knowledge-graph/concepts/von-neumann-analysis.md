---
aliases: ["von Neumann stability analysis", "vonoyman analysis"]
tags: [von-neumann-analysis, stability]
type: concept
first_seen: scientific-computing/51
sources:
  - course: scientific-computing
    lecture: "51"
    timestamps: ["01:35", "02:03"]
---
# von Neumann Analysis

A technique that substitutes a solution built from spatial exponential (Fourier) modes times an amplification factor G raised to the time-step power into a linear constant-coefficient scheme, declaring the scheme stable if the absolute value of G stays at or below one.

## Key Points from Sources

- **scientific-computing Lecture 51**

## Related Concepts

- [[Amplification Factor]] (composes) — The analysis centers on the growth or decay of the amplification factor G.
- [[Numerical Stability]] (prerequisite for) — It provides the criterion used to judge whether a scheme is stable.
