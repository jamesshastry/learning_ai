---
aliases: ["egocentric depth locomotion", "vision-coupled locomotion"]
tags: [robotics, perception, locomotion]
type: concept
first_seen: cs224r/17
sources:
  - course: cs224r
    lecture: "17"
    timestamps: ["29:08", "30:32", "37:11"]
---
# Map-Free Perceptive Locomotion

Feeding egocentric depth directly into a recurrent policy trained by teacher-student distillation, instead of building an explicit terrain map. Noisy maps destroy information the policy could use, so this approach goes further on stairs and stepping stones, where average distance was 31.24 vs 6.74 on stairs and 18.83 vs 1.09 on stepping stones.

## Key Points from Sources

- **cs224r Lecture 17**

## Related Concepts

- [[Privileged Teacher-Student Distillation]] (uses) — Depth encoder regresses privileged terrain latents
- [[Recurrent Neural Network]] (uses) — Gives the policy a longer context
