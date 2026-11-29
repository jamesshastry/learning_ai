---
aliases: ["wrist camera vs third-person camera", "multi-camera setup", "camera viewpoint"]
tags: [cameras, viewpoint, perception, hardware]
type: concept
first_seen: cs4756/19
sources:
  - course: cs4756
    lecture: "19"
    timestamps: []
---
# Egocentric vs Third-Person Cameras

A design choice in visuomotor learning between third-person (external, scene-level) cameras and egocentric (wrist-mounted) cameras. Multi-camera setups combine both. Because third-person and wrist views are not spatially aligned, images from different views should be combined with late fusion. Empirically, richer observation configurations improve success rates (e.g., Hsu et al. ICLR 2022 report much higher success for the combined observation than for a third-person + proprioception setup).

## Key Points from Sources

- **cs4756 Lecture 19**

## Related Concepts

- [[Late Fusion]] (related to) — Images from different, non-aligned views are combined via late fusion
- [[Multimodal Fusion]] (related to) — Multiple camera views are a common multimodal input to visuomotor policies
