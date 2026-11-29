---
aliases: ["early feature fusion", "input-level fusion"]
tags: [fusion, architecture, feature-maps]
type: concept
first_seen: cs4756/19
sources:
  - course: cs4756
    lecture: "19"
    timestamps: []
---
# Early Fusion

A multimodal fusion strategy that concatenates inputs early — either raw inputs or early convolutional feature maps — and then processes them jointly with the rest of the network. It forces the model to process everything jointly and places a high burden on learning. Fusing feature maps this way is only meaningful when the features are spatially aligned, for example images that share the same camera parameters so that the same pixel coordinate corresponds to the same 3D point; it may not be meaningful for images from different views.

## Key Points from Sources

- **cs4756 Lecture 19**

## Related Concepts

- [[Late Fusion]] (contrasts with) — Early fusion merges before per-modality encoding, whereas late fusion merges after
- [[Multimodal Fusion]] (part of) — Early fusion is one of the core multimodal fusion strategies
- [[Feature Tiling]] (related to) — Early fusion of a vector into feature maps is done via tiling
