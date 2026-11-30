---
aliases: ["power law scaling", "L = aN^(-b) + c"]
tags: [scaling, functional-form, theory]
type: concept
first_seen: cs312/03
sources:
  - course: cs312
    lecture: "03"
    timestamps: ["32:01", "33:37", "33:47"]
  - course: cs336
    lecture: "09"
    timestamps: ["10:00", "15:00"]
---
# Power Law

Error that falls as a power of data or model size, a straight line on log-log axes. The lecture explains it as the right-hand tail of a sigmoid when the x-axis is log scale: a guessing plateau, a predictable decline, then saturation at an irreducible error. Kolachina et al. (2012) already found this form best.

## Key Points from Sources

- **cs312 Lecture 03**
- **cs336 Lecture 09**

## Related Concepts

- [[Scaling Laws]] (component of) — The standard functional form
- [[Compute-Optimal Training]] (part of) — Power laws are the functional form fit to isoFLOP optimal points
