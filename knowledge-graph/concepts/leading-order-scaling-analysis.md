---
aliases: ["order-of-magnitude exponent analysis"]
tags: [theory, scaling]
type: concept
first_seen: cs312/06
sources:
  - course: cs312
    lecture: "06"
    timestamps: ["38:07", "38:40", "46:41"]
---
# Leading-Order Scaling Analysis

The lecture's method of tracking only the exponent of width for each quantity, ignoring constants, nonlinearities and optimizer details. It assumes no catastrophic cancellation of leading terms, which saves intractable analysis and yields practical rules. This cancellation is the main sketchy assumption, especially for nontriviality.

## Key Points from Sources

- **cs312 Lecture 06**

## Related Concepts

- [[Maximal Update Parametrization]] (enables) — Produces the scaling constraints
- [[Weight-Activation Alignment]] (uses) — Alignment exponents stand in for the unknown product behavior
