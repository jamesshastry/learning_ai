---
aliases: ["spatial soft-argmax", "feature-point extraction"]
tags: [architecture, layer, perception, feature-points]
type: concept
first_seen: cs4756/19
sources:
  - course: cs4756
    lecture: "19"
    timestamps: []
---
# Spatial Softmax

A layer that converts a convolutional feature map into a compact set of expected 2D spatial coordinates (feature points), one per channel/distribution, by applying a softmax over spatial locations and taking the expected position. It reduces the feature dimension before the fully connected layers and encodes where salient features are located, which is well suited to control. Used in Levine and Finn et al.'s End-to-End Training of Deep Visuomotor Policies (JMLR 2020).

## Key Points from Sources

- **cs4756 Lecture 19**

## Related Concepts

- [[End-to-End Visuomotor Policy]] (part of) — Spatial softmax is a component used inside deep visuomotor policy networks
- [[Robot Perception]] (related to) — Spatial softmax extracts spatial feature-point representations from images
