---
aliases: ["correlation length"]
tags: [theory, depth, prediction]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: []
---
# Trainable Depth

The depth scale $\xi_c=-1/\log\chi_1$, like a half-life for layers. Trained accuracy on MNIST and CIFAR-10 for SGD and RMSprop falls off at roughly $6\xi_c$, matching the dashed theory curves.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Edge of Chaos]] (uses) — Diverges as chi_1 approaches 1
- [[Signal Propagation Theory]] (example of) — A concrete testable prediction
