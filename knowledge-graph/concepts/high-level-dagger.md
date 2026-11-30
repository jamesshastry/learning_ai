---
aliases: ["language-correction DAgger"]
tags: [hierarchy, dagger, robotics]
type: concept
first_seen: cs224r/15
sources:
  - course: cs224r
    lecture: "15"
    timestamps: ["50:12", "51:59", "53:34"]
---
# High-Level DAgger

Running the full hierarchical system while a human issues language corrections that override the high-level policy, then fine-tuning the high level on this data with the low level frozen. It adapts the high level to low-level deficiencies, so the robot learns to self-correct. It beat vanilla imitation for the high level.

## Key Points from Sources

- **cs224r Lecture 15**

## Related Concepts

- [[DAgger]] (example of) — DAgger run in language space rather than joint space
- [[Hierarchical Imitation Learning]] (component of) — Fine-tuning stage for the high level
