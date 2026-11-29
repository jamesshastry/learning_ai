---
aliases: ["pixel skew", "skew parameter", "axis non-orthogonality"]
tags: [camera-models, intrinsic-parameters]
type: concept
first_seen: cs4756/15
sources:
  - course: cs4756
    lecture: "15"
    timestamps: []
---
# Camera Skewness

A camera artifact in which the horizontal and vertical pixel axes are not perfectly orthogonal. When the angle theta between the axes deviates from 90°, the skewness introduces a coupling between the x and y pixel coordinates, represented by the off-diagonal term -alpha*cot(theta) in the intrinsic matrix K. For theta = 90° (ideal orthogonal axes), cot(90°) = 0 and the skew term vanishes, leaving the simpler diagonal form of K. In practice, most modern cameras have negligible skewness (theta very close to 90°), so skew is often set to zero, reducing the intrinsic DoF from 5 to 4.

## Key Points from Sources

- **cs4756 Lecture 15**

## Related Concepts

- [[Camera Intrinsic Matrix]] (part of) — Skewness enters K as the off-diagonal element -alpha*cot(theta).
