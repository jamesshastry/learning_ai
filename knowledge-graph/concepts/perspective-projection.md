---
aliases: ["projective projection", "central projection"]
tags: [camera-models, projective-geometry, computer-vision]
type: concept
first_seen: cs4756/15
sources:
  - course: cs4756
    lecture: "15"
    timestamps: []
---
# Perspective Projection

The mathematical mapping from 3D camera-frame coordinates (x, y, z) to 2D image-plane coordinates, governed by the equations x' = alpha*x/z + c_x and y' = beta*y/z + c_y. The defining characteristic is division by the depth coordinate z, which makes objects appear smaller as they recede and causes parallel lines to converge at vanishing points. This division by z makes perspective projection nonlinear and prevents it from being written as a plain matrix-vector product in Euclidean coordinates; homogeneous coordinates resolve this by deferring the division to a normalization step.

## Key Points from Sources

- **cs4756 Lecture 15**

## Related Concepts

- [[Pinhole Camera Model]] (part of) — Perspective projection is the geometric consequence of the pinhole model.
- [[Homogeneous Coordinate System]] (prerequisite for) — Homogeneous coordinates are needed to express perspective projection as a linear matrix operation.
- [[Camera Intrinsic Matrix]] (related to) — The intrinsic matrix K encodes the full affine-plus-perspective projection in matrix form.
