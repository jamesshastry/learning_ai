---
aliases: ["adams molton", "implicit multistep"]
tags: [adams-moulton, implicit-schemes]
type: concept
first_seen: scientific-computing/35
sources:
  - course: scientific-computing
    lecture: "35"
    timestamps: ["07:03", "08:10"]
---
# Adams-Moulton

An implicit multistep Adams scheme that approximates f using the future time point t_{n+1}, requiring one to solve for the future value in terms of itself but gaining favorable stability properties.

## Key Points from Sources

- **scientific-computing Lecture 35**

## Related Concepts

- [[Adams Methods]] (part of) — The implicit branch of the Adams family, using the future point.
- [[Implicit Scheme]] (example of) — Its use of the unknown future value makes it implicit.
- [[Predictor-Corrector Method]] (composes) — Serves as the corrector step, refined with a predicted future value.
