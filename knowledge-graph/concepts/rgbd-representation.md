---
aliases: ["RGB-D", "RGBD image", "depth-augmented image"]
tags: [sensor-fusion, rgb, depth, robot-perception, calibration]
type: concept
first_seen: cs4756/17
sources:
  - course: cs4756
    lecture: "17"
    timestamps: []
---
# RGBD Representation

A sensor modality that combines an RGB color image with a registered depth image. The RGB channel encodes texture, color, and semantic information; the depth channel encodes 3D geometry relevant for collision detection and contact modeling. RGBD cameras (e.g., Intel RealSense, ASUS Xtion) capture both modalities on the same device but using physically separate sensors — an RGB camera and an IR/depth sensor — which have different intrinsic and extrinsic parameters. As a result, RGB and depth images are not pixel- aligned by default and must be calibrated and registered before joint use. RGBD representations are widely used in robot manipulation as they combine complementary information: appearance for recognition and depth for physical interaction.

## Key Points from Sources

- **cs4756 Lecture 17**

## Related Concepts

- [[Depth Image]] (part of) — Depth is one component of RGBD; it provides geometric information that RGB alone cannot supply.
- [[Camera Intrinsic Matrix]] (prerequisite for) — Both the RGB camera and depth camera must be independently calibrated (intrinsic + extrinsic) before RGBD fusion is possible.
- [[3D Representations]] (enables) — The depth component of RGBD can be back-projected to a colored point cloud, adding RGB attributes to each 3D point.
