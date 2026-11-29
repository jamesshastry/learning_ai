---
aliases: ["leapfrog 2-4"]
tags: [time-stepping, accuracy]
type: concept
first_seen: scientific-computing/50
sources:
  - course: scientific-computing
    lecture: "50"
    timestamps: ["07:48"]
---
# Leapfrog 24

A leapfrog scheme that keeps second-order center differencing in time but uses a fourth-order-accurate spatial derivative, dropping spatial error from delta_x^2 to delta_x^4 at the cost of using more neighbors.

## Key Points from Sources

- **scientific-computing Lecture 50**

## Related Concepts

- [[Leapfrog Scheme]] (related to) — Improves the spatial accuracy of leapfrog 22 while keeping its time order.
