---
aliases: []
tags: [architecture, theory]
type: concept
first_seen: cs153/14
sources:
  - course: cs153
    lecture: "14"
    timestamps: ["32:15", "32:32", "32:56", "33:54", "34:48"]
---
# Abstract vs Pixel-Space Representation

The choice between simple abstract representations and detailed pixel space. With limited compute, Riachi picks abstract, because the model does not spend FLOPs on texture. With infinite compute he would model everything, since texture matters for tasks like laundry.

## Key Points from Sources

- **cs153 Lecture 14**

## Related Concepts

- [[World Model]] (related to) — The right representation depends on what the world model must do.
- [[Compute Shortage]] (related to) — Limited compute pushes the choice toward abstract representations.
