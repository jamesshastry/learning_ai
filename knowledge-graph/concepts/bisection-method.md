---
aliases: ["bisection", "interval halving", "Bisection", "bsection", "bisecting", "halving d-beta"]
tags: [root-finding, numerical-methods, bisection, optimization, iteration, convergence]
type: concept
first_seen: scientific-computing/03
sources:
  - course: scientific-computing
    lecture: "03"
    timestamps: ["08:48", "09:00", "11:38"]
  - course: scientific-computing
    lecture: "04"
    timestamps: ["08:04", "14:341"]
  - course: scientific-computing
    lecture: "23"
    timestamps: ["03:35"]
  - course: scientific-computing
    lecture: "38"
    timestamps: ["05:24", "05:52"]
  - course: scientific-computing
    lecture: "39"
    timestamps: ["07:30", "14:37"]
---
# Bisection Method

A root-finding technique that starts with two points bracketing a sign change, repeatedly cuts the interval in half, and keeps the sub-interval still containing the zero crossing until the root is located within a tolerance.

## Key Points from Sources

- **scientific-computing Lecture 03**
- **scientific-computing Lecture 04**
- **scientific-computing Lecture 23**
- **scientific-computing Lecture 38**
- **scientific-computing Lecture 39**

## Related Concepts

- [[For Loop]] (example of) — Uses a for loop to repeat the halving a bounded number of times.
- [[If Statement]] (example of) — Uses two if statements to pick the interval side and to stop at tolerance.
- [[Break Command]] (related to) — A tolerance if statement triggers break to exit early for efficiency.
- [[Newton-Raphson Iteration]] (contrasts with) — Bisection needs bracketing and more iterations than Newton-Raphson.
- [[Root Finding]] (example of) — Bisection is another method for solving f(x) = 0.
- [[Golden Search]] (related to) — Golden search generalizes bisection using overlapping intervals.
- [[Shooting Method]] (part of) — Provides the iteration used to adjust the shooting launch angle.
- [[Error Tolerance]] (related to) — Bisection continues until the landing is within the specified tolerance.
