---
aliases: ["projection matrix", "M matrix", "camera projection matrix", "camera intrinsics", "camera extrinsics", "camera matrix", "projection ambiguity", "Camera Model"]
tags: [camera-models, projective-geometry, computer-vision, perception, vision, geometry]
type: concept
first_seen: cs4756/15
sources:
  - course: cs4756
    lecture: "15"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
---
# Camera Matrix

The full 3x4 matrix M = K[R T] that maps a homogeneous 3D world-frame point to a homogeneous 2D image pixel coordinate: P' = M*P_w, where P_w = [x, y, z, 1]^T. It combines the 3x3 intrinsic matrix K (5 DoF) with the 3x4 extrinsic matrix [R T] (rotation R: 3 DoF, translation T: 3 DoF), for a total of 11 degrees of freedom. Each row m_i of M is a 4-vector, and the pixel coordinates are recovered by u = (m_1 * P) / (m_3 * P), v = (m_2 * P) / (m_3 * P). The camera matrix encodes both the internal optics/sensor characteristics and the camera's pose in the world.

## Key Points from Sources

- **cs4756 Lecture 15**
- **cs4756 Lecture 20**

## Related Concepts

- [[Camera Intrinsic Matrix]] (part of) — K is the intrinsic factor of M.
- [[SE(3) Transform]] (part of) — [R T] is the extrinsic factor of M, encoding the camera-to-world pose.
- [[Camera Calibration]] (prerequisite for) — Camera calibration estimates M (or equivalently K, R, T) from data.
- [[Perspective Projection]] (enables) — M encodes perspective projection as a single matrix multiplication in homogeneous coordinates.
- [[3D Representations]] (prerequisite for) — Resolving projection ambiguity requires depth or 3D representations like point clouds
- [[Degrees of Freedom]] (example of) — The 11-DoF camera matrix is an application of the degrees-of-freedom concept
