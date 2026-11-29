---
aliases: ["future state prediction"]
tags: [forecasting, dynamic-mode-decomposition]
type: concept
first_seen: scientific-computing/83
sources:
  - course: scientific-computing
    lecture: "83"
    timestamps: ["18:09", "19:53", "20:17"]
---
# DMD Forecasting

Predicting future states by walking the superposition of DMD modes, eigenvalues, and weights forward in time; trivial because the model is linear, and stable by design when eigenvalues are constrained.

## Key Points from Sources

- **scientific-computing Lecture 83**

## Related Concepts

- [[Linear Dynamical System Assumption]] (example of) — Forecasting exploits the closed-form exponential solution of the linear model.
- [[Dynamic Mode Decomposition]] (related to) — BOP-DMD forecasts also carry variance estimates.
