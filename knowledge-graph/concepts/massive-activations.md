---
aliases: []
tags: [attention, activations]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: ["44:55", "45:47"]
---
# Massive Activations

Very large activation spikes at position 0 found by Sun, Chen, Kolter and Liu. They dominate anything later layers write into the residual stream, so a near-constant value flows upward and acts as a "universal key" that any head can attend to when it wants a no-op. An explicit key-value bias or a special sink token makes them go away.

## Key Points from Sources

- **cs312 Lecture 12**

## Related Concepts

- [[Attention Sink]] (related to) — Mechanism behind the sink on position 0
