---
aliases: []
tags: [reward, robotics]
type: concept
first_seen: cs224r/17
sources:
  - course: cs224r
    lecture: "17"
    timestamps: ["10:02", "10:27", "26:43", "45:03"]
---
# Locomotion Reward Design

Reward composed of velocity tracking (the task) plus terms that minimize energy and ground impact, with stability and hardware-damage penalties because simulation has no damage. RMA used ten terms, balanced by adding one at a time and tuning only that coefficient. Velocity tracking alone fully specifies locomotion, unlike manipulation.

## Key Points from Sources

- **cs224r Lecture 17**

## Related Concepts

- [[Reward Shaping]] (related to) — Auxiliary terms bias toward transferable behavior
