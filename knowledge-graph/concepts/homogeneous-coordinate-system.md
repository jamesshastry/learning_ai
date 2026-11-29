---
aliases: ["projective coordinates", "homogeneous coordinates"]
tags: [projective-geometry, linear-algebra, camera-models]
type: concept
first_seen: cs4756/15
sources:
  - course: cs4756
    lecture: "15"
    timestamps: []
---
# Homogeneous Coordinate System

A mathematical representation that adds one extra dimension to standard Euclidean coordinates so that perspective projection can be expressed as a matrix multiplication. A 3D point [x, y, z]^T becomes [x, y, z, 1]^T (or any scalar multiple [lambda*x, lambda*y, lambda*z, lambda]^T). A 2D point [x, y]^T becomes [x, y, 1]^T. Recovering Euclidean coordinates requires dividing all components by the last: [x, y, z, w]^T -> [x/w, y/w, z/w]^T. The power of this system is that the nonlinear division by depth in perspective projection is captured by the matrix multiplication itself, with the normalization step performing the actual division. This allows the entire camera pipeline to be written as P' = M*P.

## Key Points from Sources

- **cs4756 Lecture 15**

## Related Concepts

- [[Perspective Projection]] (enables) — Homogeneous coordinates linearize perspective projection into a matrix multiply.
- [[Camera Intrinsic Matrix]] (prerequisite for) — The intrinsic matrix K operates on homogeneous coordinates.
- [[SE(3) Transform]] (related to) — SE(3) rigid-body transforms are also conveniently expressed as 4x4 matrix multiplications in homogeneous form.
