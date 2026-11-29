---
aliases: ["zeroth component", "mean mode fix"]
tags: [wave-numbers, numerical-stability]
type: concept
first_seen: scientific-computing/57
sources:
  - course: scientific-computing
    lecture: "57"
    timestamps: ["07:58"]
---
# Zeroth-Mode Divide-by-Zero Fix

A safeguard that sets the zeroth (mean) wave-number component to a tiny value such as 1e-6 so that dividing by kx^2 + ky^2 in the Poisson solve does not divide by zero.

## Key Points from Sources

- **scientific-computing Lecture 57**

## Related Concepts

- [[Poisson Solve]] (prerequisite for) — Prevents the Poisson division from failing at the zeroth mode.
