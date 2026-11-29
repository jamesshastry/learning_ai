---
aliases: ["calibration", "camera parameter estimation"]
tags: [camera-calibration, computer-vision, robotics]
type: concept
first_seen: cs4756/15
sources:
  - course: cs4756
    lecture: "15"
    timestamps: []
---
# Camera Calibration

The process of estimating the intrinsic parameters K and extrinsic parameters R, T of a camera from observed 3D-to-2D point correspondences. A calibration target (typically a checkerboard with precisely known corner positions) provides n 3D points P_i with known world coordinates and their corresponding detected 2D pixel positions p_i = [u_i, v_i]^T. Each correspondence imposes 2 linear constraints on the 11 entries of the camera matrix M, so at least 6 correspondences (giving 12 constraints > 11 unknowns) are needed. In practice, many more points are used to reduce the effect of corner detection noise. For robot systems, calibration can be done with a static camera observing an onboard checkerboard (pose known via kinematics), or an onboard wrist camera observing a static checkerboard.

## Key Points from Sources

- **cs4756 Lecture 15**

## Related Concepts

- [[Camera Matrix]] (enables) — Calibration produces the camera matrix M = K[R T].
- [[Camera Intrinsic Matrix]] (enables) — Calibration recovers the 5 intrinsic parameters in K.
- [[SE(3) Transform]] (enables) — Calibration recovers the 6 extrinsic parameters (R and T).
- [[Homogeneous Coordinate System]] (related to) — The calibration linear system is derived using the homogeneous form of the projection equation.
