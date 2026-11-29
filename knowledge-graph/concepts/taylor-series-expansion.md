---
aliases: ["taylor series", "taylor expansion", "matching terms", "Taylor expansion"]
tags: [taylor-series, approximation, numerical-methods, error-analysis, numerical-differentiation]
type: concept
first_seen: scientific-computing/15
sources:
  - course: scientific-computing
    lecture: "15"
    timestamps: ["03:30", "03:53"]
  - course: scientific-computing
    lecture: "34"
    timestamps: ["14:12", "16:36", "18:04"]
  - course: scientific-computing
    lecture: "36"
    timestamps: ["01:06", "02:46"]
  - course: scientific-computing
    lecture: "40"
    timestamps: ["02:27", "03:08"]
---
# Taylor Series Expansion

Taylor series expansion approximates a function using its derivatives and is the core tool for deriving numerical schemes; matching the expansions of the future state and a proposed update formula yields equations that determine scheme parameters and push the error to higher order.

## Key Points from Sources

- **scientific-computing Lecture 15**
- **scientific-computing Lecture 34**
- **scientific-computing Lecture 36**
- **scientific-computing Lecture 40**

## Related Concepts

- [[Finite Difference Approximation]] (prerequisite for) — Finite difference formulas are derived by adding or subtracting Taylor expansions.
- [[Taylor Series Error Analysis]] (related to) — The discarded higher-order Taylor term is the truncation error.
- [[Time Stepping Stencil]] (prerequisite for) — Nearly all time-stepping schemes are derived from Taylor expansions.
- [[Fourth-Order Runge-Kutta]] (prerequisite for) — The Runge-Kutta coefficients come from Taylor expanding a multi-stage update.
- [[Euler Method]] (prerequisite for) — The Euler scheme is derived by truncating a Taylor series expansion.
- [[Accuracy and Stability]] (prerequisite for) — The dropped higher-order Taylor term is the source of truncation error.
