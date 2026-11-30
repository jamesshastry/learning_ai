---
aliases: ["robot configuration", "proprioceptive state", "robot state"]
tags: [robotics, sensing, proprioception, state, multimodal, input]
type: concept
first_seen: cs224r/17
sources:
  - course: cs224r
    lecture: "17"
    timestamps: ["15:00", "39:36", "39:49"]
  - course: cs4756
    lecture: "19"
    timestamps: []
  - course: config-2026
    lecture: "19"
    timestamps: ["14:50"]
---
# Proprioception

Internal state information about the robot itself, such as joint angles and end-effector pose, represented as a vector [D_proprio]. It is a non-visual modality that is fused with image features in a visuomotor policy, either by vector concatenation (as in the JMLR 2020 deep visuomotor policies, where the 39-dim robot configuration is concatenated after a spatial softmax) or by tiling into feature maps. Proprioceptive history can also serve as the sole input to a distilled student policy.

## Key Points from Sources

- **cs224r Lecture 17**
- **cs4756 Lecture 19**
- **config-2026 Lecture 19**

## Related Concepts

- [[Adaptation Module]] (component of) — Its input signal
- [[In-Hand Object Rotation]] (enables) — Used as contact detection
- [[Feature Tiling]] (related to) — Proprioception vectors are tiled into spatial feature maps to fuse with images
- [[Policy Distillation]] (related to) — A student policy may rely on proprioceptive history to imitate a state-based teacher
- [[Teleoperation]] (part of) — one of the two data streams teleop produces
