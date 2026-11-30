---
aliases: ["predictor corrector", "MacCormack scheme", "McCormic scheme", "Predictor-Corrector Scheme"]
tags: [predictor-corrector, time-stepping, implicit-schemes]
type: concept
first_seen: scientific-computing/35
sources:
  - course: scientific-computing
    lecture: "35"
    timestamps: ["09:29", "10:33"]
  - course: scientific-computing
    lecture: "50"
    timestamps: ["11:26"]
---
# Predictor-Corrector Method

A widely used two-step time-stepping method that uses Adams-Bashforth to predict the future value, then feeds that prediction into Adams-Moulton, making the implicit corrector explicit while retaining strong stability and accuracy.

## Key Points from Sources

- **scientific-computing Lecture 35**
- **scientific-computing Lecture 50**

## Related Concepts

- [[Adams-Bashforth]] (composes) — Used as the explicit predictor of the future value.
- [[Adams-Moulton]] (composes) — Used as the corrector, applied to the predicted future value.
- [[Implicit Scheme]] (related to) — Gains implicit-method stability without solving an implicit equation.
- [[Backward Euler Scheme]] (related to) — Avoids the matrix solve required by fully implicit schemes.
- [[Forward and Backward Difference]] (composes) — Uses an explicit Euler-like step as the prediction stage.
