---
aliases: ["robot configuration", "proprioceptive state", "robot state"]
tags: [proprioception, state, multimodal, input]
type: concept
first_seen: cs4756/19
sources:
  - course: cs4756
    lecture: "19"
    timestamps: []
---
# Proprioception

Internal state information about the robot itself, such as joint angles and end-effector pose, represented as a vector [D_proprio]. It is a non-visual modality that is fused with image features in a visuomotor policy, either by vector concatenation (as in the JMLR 2020 deep visuomotor policies, where the 39-dim robot configuration is concatenated after a spatial softmax) or by tiling into feature maps. Proprioceptive history can also serve as the sole input to a distilled student policy.

## Key Points from Sources

- **cs4756 Lecture 19**

## Related Concepts

- [[Feature Tiling]] (related to) — Proprioception vectors are tiled into spatial feature maps to fuse with images
- [[Policy Distillation]] (related to) — A student policy may rely on proprioceptive history to imitate a state-based teacher
