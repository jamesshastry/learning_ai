---
aliases: []
tags: [mup, theory]
type: concept
first_seen: cs312/06
sources:
  - course: cs312
    lecture: "06"
    timestamps: ["36:46", "41:53", "42:09"]
  - course: cs312
    lecture: "07"
    timestamps: ["03:39", "04:16", "15:14"]
---
# Weight-Activation Alignment

The exponent describing how large a matrix-vector product grows relative to the naive product of sizes. Independent random pairs give $\sqrt n$ (exponent one half) and fully aligned pairs give $n$ (exponent 1). It starts at 0.5 at init and rises during training to between 0.5 and 1.

## Key Points from Sources

- **cs312 Lecture 06**
- **cs312 Lecture 07**

## Related Concepts

- [[ABC Parametrization]] (component of) — Alpha, omega and u enter the constraints
- [[Leading-Order Scaling Analysis]] (part of) — Free exponents that absorb what exponent bookkeeping cannot determine
- [[CompleteP]] (prerequisite for) — Motivates the 1/r multiplier
- [[Hyperball Optimizer]] (related to) — Used to reason about its width exponent
