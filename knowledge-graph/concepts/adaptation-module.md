---
aliases: ["adaptation network"]
tags: [robotics, adaptation]
type: concept
first_seen: cs224r/17
sources:
  - course: cs224r
    lecture: "17"
    timestamps: ["12:24", "13:08", "15:20"]
---
# Adaptation Module

A network that takes the last 50 state-action pairs and regresses the extrinsics latent, replacing the privileged encoder at deployment. It runs at 10 Hz while the base policy runs at 100 Hz, and turning it off (freezing the first estimate) degrades performance on payloads and foam.

## Key Points from Sources

- **cs224r Lecture 17**

## Related Concepts

- [[Privileged Teacher-Student Distillation]] (example of) — The student half of the teacher-student pair
- [[DAgger]] (uses) — Trained with DAgger-style supervision from the teacher latent
