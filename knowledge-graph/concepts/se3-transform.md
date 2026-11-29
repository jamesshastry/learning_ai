---
aliases: ["rigid-body transform", "extrinsic transform", "Euclidean group SE(3)"]
tags: [rigid-body-transforms, lie-groups, extrinsic-parameters, robotics]
type: concept
first_seen: cs4756/15
sources:
  - course: cs4756
    lecture: "15"
    timestamps: []
---
# SE(3) Transform

The Special Euclidean group SE(3) describes rigid-body motions in 3D space, combining a rotation R in SO(3) (3 degrees of freedom) and a translation T in R^3 (3 degrees of freedom) for a total of 6 DoF. In homogeneous matrix form:
  [R  T]   (4x4)
  [0  1]
A point P_w in world coordinates is mapped to camera coordinates by P_c = [R T; 0 1] * P_w. The rotation R can be parameterized as a product of elementary rotations: R = R_x(alpha)*R_y(beta)*R_z(gamma). SE(3) transforms are the extrinsic parameters in the full camera model, encoding the camera's pose (position and orientation) relative to the world frame.

## Key Points from Sources

- **cs4756 Lecture 15**

## Related Concepts

- [[Camera Matrix]] (part of) — The extrinsic matrix [R T] is the SE(3) component of the full camera matrix M = K[R T].
- [[Camera Calibration]] (prerequisite for) — R and T must be estimated (or known from kinematics) during calibration.
- [[Homogeneous Coordinate System]] (related to) — SE(3) transforms are most cleanly expressed as 4x4 matrix multiplications in homogeneous coordinates.
