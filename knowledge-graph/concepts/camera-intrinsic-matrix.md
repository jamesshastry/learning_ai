---
aliases: ["K matrix", "intrinsic matrix", "calibration matrix", "camera calibration matrix"]
tags: [camera-models, intrinsic-parameters, projective-geometry, camera-model, calibration, geometry, projection]
type: concept
first_seen: cs4756/15
sources:
  - course: cs4756
    lecture: "15"
    timestamps: []
  - course: cs4756
    lecture: "17"
    timestamps: []
---
# Camera Intrinsic Matrix

A 3x3 upper-triangular matrix K that encodes all internal camera parameters, mapping camera-frame 3D coordinates (in homogeneous form) to homogeneous image pixel coordinates. Its general form is:
  K = [[alpha, -alpha*cot(theta), c_x],
       [0,     beta/sin(theta),   c_y],
       [0,     0,                 1  ]]
The five parameters (5 degrees of freedom) are: alpha (horizontal effective focal length in pixels = f*k), beta (vertical effective focal length in pixels = f*l), c_x and c_y (principal point coordinates), and theta (the angle between pixel axes, capturing skewness). For most modern cameras theta ≈ 90° so the off-diagonal skew term vanishes. The projection with only intrinsics (assuming the point is already in camera frame) is P' = [K | 0] * P.

## Key Points from Sources

- **cs4756 Lecture 15**
- **cs4756 Lecture 17**

## Related Concepts

- [[Perspective Projection]] (enables) — K encodes the full perspective projection plus pixel scaling and offset.
- [[Camera Skewness]] (part of) — The skew parameter theta appears as the off-diagonal entry -alpha*cot(theta) in K.
- [[Principal Point]] (part of) — The principal point (c_x, c_y) offsets the optical axis to pixel coordinates.
- [[Camera Matrix]] (part of) — K is the intrinsic factor in the full camera matrix M = K[R T].
- [[Camera Calibration]] (prerequisite for) — K must be estimated during camera calibration.
- [[Depth Image]] (prerequisite for) — K^{-1} is applied to each depth pixel to recover 3D coordinates.
- [[RGBD Representation]] (prerequisite for) — Separate intrinsic calibration of RGB and depth cameras is needed before the two modalities can be spatially aligned.
