---
aliases: ["depth map", "range image", "2.5D image"]
tags: [depth-sensing, 3d-representation, camera-model, sensor-data]
type: concept
first_seen: cs4756/17
sources:
  - course: cs4756
    lecture: "17"
    timestamps: []
---
# Depth Image

A 2D array of shape [W, H] where each element stores the scalar distance d from the camera center to the nearest object surface along the corresponding camera ray. Captured by structured-light sensors, time-of-flight sensors, or LiDAR. Classified as "2.5D" because it encodes a surface from a single viewpoint rather than full 3D geometry. Each pixel (x', y') with depth d back-projects to 3D via the equation [x, y, z]^T = d * K^{-1} * [x', y', 1]^T, where K is the camera intrinsic matrix. View-dependent: only the surfaces visible from the sensor pose are captured.

## Key Points from Sources

- **cs4756 Lecture 17**

## Related Concepts

- [[Camera Intrinsic Matrix]] (related to) — K is required to back-project depth pixels into 3D coordinates.
- [[3D Representations]] (enables) — Depth images are a primary source for generating point clouds via per-pixel back-projection and optional world-frame transformation.
- [[Dex-Net 4-DoF Grasp Detection]] (enables) — Dex-Net 2.0 uses depth images as input to a CNN for predicting grasp success probability, avoiding the table-height assumption needed for pure RGB-based grasping.
