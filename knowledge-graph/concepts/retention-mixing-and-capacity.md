---
aliases: []
tags: [sequence-models, signal-propagation]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: []
---
# Retention, Mixing, and Capacity

The lecture's three-way view of a sequence layer through the generalized end-to-end Jacobian $M_{ts}=\partial y_t/\partial x_s$. Retention asks whether signal travels between positions, mixing asks whether the right items can be stored and retrieved and how inputs interact, and capacity asks how many items can be carried. Architectures trade these off.

## Key Points from Sources

- **cs312 Lecture 12**

## Related Concepts

- [[Jacobian]] (uses) — Generalizes the depth end-to-end Jacobian to a causal block matrix
- [[Associative Memory Capacity]] (related to) — Quantifies the capacity axis
