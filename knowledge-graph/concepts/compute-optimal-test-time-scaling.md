---
aliases: []
tags: [scaling, inference]
type: concept
first_seen: cs329a/02
sources:
  - course: cs329a
    lecture: "02"
    timestamps: ["34:46", "38:00", "36:41"]
---
# Compute-Optimal Test-Time Scaling

Allocating inference compute across parallel and sequential strategies according to question difficulty, defined by per-problem pass@1 into five bins. On easy and medium questions extra test-time compute can beat scaling pretraining; on the hardest ones larger pretrained models still win. The goal is the minimum generation budget for a target accuracy.

## Key Points from Sources

- **cs329a Lecture 02**

## Related Concepts

- [[Parallel vs Sequential Test-Time Scaling]] (uses) — Chooses the ratio per difficulty bin
- [[Test-Time Compute]] (part of) — A strategy within test-time scaling
