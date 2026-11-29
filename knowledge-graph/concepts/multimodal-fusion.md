---
aliases: ["multimodal input fusion", "sensor fusion", "modality fusion"]
tags: [fusion, multimodal, architecture]
type: concept
first_seen: cs4756/19
sources:
  - course: cs4756
    lecture: "19"
    timestamps: []
---
# Multimodal Fusion

The problem of combining inputs of different shapes and modalities into a single representation for a visuomotor policy. Typical modalities include third-person images [W,H,3], proprioception [D_proprio], wrist-camera images [W,H,3], goal images [W,H,3], segmentation masks [W,H,K], and depth images [W,H]. The main strategies are early fusion, late fusion, and tiling for combining spatial feature maps with vector features. The same principles apply to both CNN and transformer backbones.

## Key Points from Sources

- **cs4756 Lecture 19**

## Related Concepts

- [[Early Fusion]] (composes) — Early fusion is one strategy for combining modalities
- [[Late Fusion]] (composes) — Late fusion is another strategy for combining modalities
- [[Feature Tiling]] (composes) — Tiling fuses vector modalities with spatial feature maps
- [[End-to-End Visuomotor Policy]] (part of) — Multimodal fusion is a component inside multimodal visuomotor policies
