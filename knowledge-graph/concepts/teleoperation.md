---
aliases: ["teleop"]
tags: [robot-learning, data-collection, demonstrations, virtual-reality]
type: concept
first_seen: cs4756/02
sources:
  - course: cs4756
    lecture: "02"
    timestamps: []
  - course: config-2026
    lecture: "19"
    timestamps: ["13:00", "13:11", "14:17", "14:48"]
---
# Teleoperation

Here, VR whole-body teleoperation for data collection. The demonstrator wears a headset (pass-through, then a photosphere of the robot's view), chest, wand and foot trackers, and optionally gloves, and tries to "become the robot" so their motions are natural. The resulting proprioception and perception pairs train a pixels-to-torque model. Because every motion is recorded, conventional input such as button presses becomes a design problem.

## Key Points from Sources

- **cs4756 Lecture 02**
- **config-2026 Lecture 19**

## Related Concepts

- [[End-to-End Robot Learning]] (enables) — Teleoperated demonstrations provide training data for learned policies
- [[Simulation for Robot Learning]] (contrasts with) — Teleoperation provides real-world data; simulation provides synthetic data
- [[Imitation Learning]] (enables) — supplies demonstration data
- [[Proprioception]] (uses) — logs the robot's sense of where its limbs are
