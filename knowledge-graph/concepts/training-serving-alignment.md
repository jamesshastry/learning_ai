---
aliases: ["numerics drift", "training-to-serving transition"]
tags: [inference, numerics, mlops, quality-regression]
type: concept
first_seen: own-your-intelligence-2026/04
sources:
  - course: own-your-intelligence-2026
    lecture: "04"
    timestamps: ["13:19"]
---
# Training-Serving Alignment

Keeping the training stack and the serving tier numerically consistent, since differing libraries, numerics, and optimizations over the same matrix multiplications yield different results — so a training outcome may fail to replicate or lose precision in production.

## Key Points from Sources

- **own-your-intelligence-2026 Lecture 04**

## Related Concepts

- [[Post-Training Failure Modes]] (component of) — quality silently drops at the handoff if the stacks are not aligned
