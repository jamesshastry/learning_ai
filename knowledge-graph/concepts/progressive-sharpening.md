---
aliases: []
tags: [optimization, sharpness, dynamics, loss-landscape]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: ["04:10", "29:23", "56:52"]
  - course: cs312
    lecture: "10"
    timestamps: ["16:47", "17:02", "17:15"]
---
# Progressive Sharpening

The tendency of sharpness to rise during training until it reaches the Edge of Stability threshold. After a learning-rate drop it pushes the model into sharper regions again. Nobody knows why it happens; the staff describe it as "an invisible force" and offer extra credit for an explanation.

## Key Points from Sources

- **cs312 Lecture 09**
- **cs312 Lecture 10**

## Related Concepts

- [[Edge of Stability]] (prerequisite for) — Sharpness must rise to the threshold first
- [[Gradient Flow]] (related to) — Gradient flow keeps sharpening forever past the threshold
- [[Edge of Stability]] (enables) — Sharpening reaches the stability threshold
