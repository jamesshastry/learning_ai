---
aliases: ["gradient vector", "downhill direction", "gradient of f", "del f"]
tags: [calculus, optimization, gradient]
type: concept
first_seen: cs221/02
sources:
  - course: cs221
    lecture: "02"
    timestamps: ["22:53", "30:00", "32:21"]
  - course: scientific-computing
    lecture: "11"
    timestamps: ["03:50", "04:06"]
  - course: scientific-computing
    lecture: "24"
    timestamps: ["03:08", "05:15"]
---
# Gradient

The full tensor of partial derivatives of a scalar-valued function, with the same shape as the input. It points in the direction that increases the function the most, with magnitude giving the increase per unit movement, so the negative gradient decreases the function the fastest. For $f(x)=(\sum x_i)^2$ it is $2\sum x_i\cdot\mathbf{1}$.

## Key Points from Sources

- **cs221 Lecture 02**
- **scientific-computing Lecture 11**
- **scientific-computing Lecture 24**

## Related Concepts

- [[Partial Derivative]] (uses) — Composed of one partial per input element
- [[Gradient Descent]] (prerequisite for) — Descent steps in the negative gradient direction
- [[Quadratic Form]] (related to) — The gradient of the quadratic form is set to zero to find the solution.
- [[Loss Function]] (related to) — Computed from the objective function to find where it is minimized.
