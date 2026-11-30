---
aliases: ["numerical roundoff", "floating-point error", "finite precision error", "Roundoff Error"]
tags: [roundoff-error, precision, round-off-error, error-analysis]
type: concept
first_seen: scientific-computing/15
sources:
  - course: scientific-computing
    lecture: "15"
    timestamps: ["15:53", "18:44"]
  - course: scientific-computing
    lecture: "36"
    timestamps: ["08:53", "09:40"]
---
# Round-off Error

The error from representing numbers in finite (double) precision, roughly 16 decimal places; in differentiation it scales like 1/Δt, so it grows as the step size becomes very small.

## Key Points from Sources

- **scientific-computing Lecture 15**
- **scientific-computing Lecture 36**

## Related Concepts

- [[Taylor Series Error Analysis]] (contrasts with) — Roundoff grows as Δt shrinks while truncation shrinks, defining a trade-off.
- [[Optimal Step Size]] (prerequisite for) — The growth of roundoff at small Δt is what creates an optimal step size.
- [[Accuracy and Stability]] (contrasts with) — Truncation error shrinks with delta t while round-off grows, giving a tradeoff.
