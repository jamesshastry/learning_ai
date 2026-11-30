---
aliases: ["fourth order Runge-Kutta", "RK4", "brangakata", "runge-kutta fourth order", "Runge-Kutta Method"]
tags: [runge-kutta, time-stepping]
type: concept
first_seen: scientific-computing/34
sources:
  - course: scientific-computing
    lecture: "34"
    timestamps: ["19:48", "20:11", "21:01"]
  - course: scientific-computing
    lecture: "36"
    timestamps: ["07:55", "20:46"]
---
# Fourth-Order Runge-Kutta

Fourth-order Runge-Kutta is the canonical go-to time-stepping scheme, correcting the current state with four slope stages (current point, two midpoints, and the endpoint) so that its error is pushed to order delta t to the fourth.

## Key Points from Sources

- **scientific-computing Lecture 34**
- **scientific-computing Lecture 36**

## Related Concepts

- [[Time Stepping Stencil]] (example of) — A higher-order scheme offering a strong accuracy-stability trade-off.
- [[First-Order System]] (related to) — It applies to systems of first-order equations, so higher-order equations must be rewritten.
- [[Euler Method]] (contrasts with) — Far more accurate and stable than Euler at the same step size.
- [[Accuracy and Stability]] (related to) — Achieves order delta-t-to-the-fourth global error versus Euler's order delta t.
