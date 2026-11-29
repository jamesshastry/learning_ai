---
aliases: ["tiling", "spatial tiling", "feature broadcasting"]
tags: [optimization, fusion, architecture, proprioception]
type: concept
first_seen: cs336/06
sources:
  - course: cs336
    lecture: "06"
    timestamps: ["15:00"]
  - course: cs4756
    lecture: "19"
    timestamps: []
---
# Feature Tiling

A technique for fusing a vector-valued modality (such as proprioception or a motor command) with a spatial feature map: the vector feature is repeated (tiled) at every spatial location and concatenated along the channel dimension, preserving spatial structure for subsequent convolution. An alternative is to flatten the feature map to a vector and concatenate the vector features directly. Tiling is used, for example, to inject the motor command into the grasp-evaluation network of hand-eye coordination.

## Key Points from Sources

- **cs336 Lecture 06**
- **cs4756 Lecture 19**

## Related Concepts

- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
- [[Multimodal Fusion]] (part of) — Tiling is the standard way to fuse feature maps with feature vectors
- [[Proprioception]] (related to) — Proprioception vectors are commonly tiled into image feature maps
