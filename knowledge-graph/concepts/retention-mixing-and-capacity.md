---
aliases: []
tags: [sequence-models, signal-propagation]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: ["08:05", "09:09", "10:54"]
---
# Retention, Mixing, and Capacity

The lecture's three-part view of a sequence layer, read from the generalized end-to-end Jacobian, a lower-triangular block matrix with blocks $M_{ts}=\partial y_t/\partial x_s$. Retention asks whether a signal can travel from one position to a far one (the depth question again). Mixing asks which inputs feed an output, how sensitive it is to each, and whether they combine well. Capacity asks how many inputs or facts the state can carry, which matters because the input is usually much larger than the state. Architectures trade these off against each other and against systems cost.

## Key Points from Sources

- **cs312 Lecture 12**

## Related Concepts

- [[Jacobian]] (related to) — Generalizes the depth end-to-end Jacobian to many inputs and outputs
- [[Associative Memory Capacity]] (related to) — Makes the capacity question concrete
- [[Attention Sink]] (related to) — A failure of the mixing axis
