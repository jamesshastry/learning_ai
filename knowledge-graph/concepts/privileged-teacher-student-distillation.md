---
aliases: ["teacher-student training", "privileged information distillation"]
tags: [robotics, distillation, sim-to-real]
type: concept
first_seen: cs224r/17
sources:
  - course: cs224r
    lecture: "17"
    timestamps: ["12:31", "33:48", "34:06"]
---
# Privileged Teacher-Student Distillation

First train a teacher with RL using simulator-only information, such as environment parameters or exact terrain height. Then train a deployable student (history encoder or depth encoder) to reproduce the teacher's latents by supervised learning on the student's own rollouts. This avoids rendering vision inside the RL loop, which would be far slower.

## Key Points from Sources

- **cs224r Lecture 17**

## Related Concepts

- [[Distillation]] (related to) — Policy and representation distillation from teacher to student
- [[DAgger]] (uses) — Data collection and labeling procedure
