---
aliases: ["scale ref"]
tags: [failure-modes, reference-images, consistency]
type: concept
first_seen: config-2026/03
sources:
  - course: config-2026
    lecture: "03"
    timestamps: ["17:49", "18:02", "18:11"]
---
# Scale Reference Module

A workflow step added because generations failed when models had no context for real-world size, which made toys out of proportion next to dogs. It feeds explicit size information (toy versus dog) to create a reference image that becomes the feeder for the studio shots.

## Key Points from Sources

- **config-2026 Lecture 03**

## Related Concepts

- [[Feeder Image]] (enables) — produces the proportion-correct feeder
- [[Context Engineering]] (example of) — supplies missing context the model can't infer
