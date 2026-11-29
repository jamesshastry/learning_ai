---
aliases: ["modular policy networks"]
tags: [modular-networks, transfer-learning, robotics, architecture]
type: concept
first_seen: cs4756/22
sources:
  - course: cs4756
    lecture: "22"
    timestamps: []
---
# Modular Networks

Network architectures decomposed into task-specific and robot-specific modules. The task module g(·) encodes behavior for a particular manipulation task; the robot module f(·) encodes embodiment properties (kinematics, morphology). At inference, modules for unseen (robot, task) combinations are composed from trained components, enabling O(R×T) combinations from O(R+T) modules.

## Key Points from Sources

- **cs4756 Lecture 22**

## Related Concepts

- [[Transfer Learning]] (part of) — Modularity enables selective reuse across tasks and robot embodiments.
- [[Catastrophic Forgetting]] (related to) — Modular designs protect earlier modules from being overwritten by new task updates.
