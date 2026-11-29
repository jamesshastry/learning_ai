---
aliases: ["Ax = b update", "solving J Delta x = F"]
tags: [nonlinear-systems, linear-algebra]
type: concept
first_seen: scientific-computing/14
sources:
  - course: scientific-computing
    lecture: "14"
    timestamps: ["05:00", "07:31"]
---
# Linear Update Step

Within each iteration, the step Delta x is computed by solving an Ax = b linear system formed from the Jacobian and the evaluated function, then added to the current guess.

## Key Points from Sources

- **scientific-computing Lecture 14**

## Related Concepts

- [[Multivariate Newton's Method]] (part of) — This linear solve is the core update inside the Newton/gradient-descent loop.
