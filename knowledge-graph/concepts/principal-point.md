---
aliases: ["image center", "optical center in image", "c_x c_y"]
tags: [camera-models, intrinsic-parameters]
type: concept
first_seen: cs4756/15
sources:
  - course: cs4756
    lecture: "15"
    timestamps: []
---
# Principal Point

The 2D pixel coordinate C' = [c_x, c_y] where the optical axis of the lens pierces the image plane. In an ideal camera mounted perfectly, the principal point would coincide with the geometric center of the sensor. In practice it deviates due to manufacturing tolerances. Adding the principal point offset converts from metric image-plane coordinates (centered at the optical axis) to the pixel coordinate system (origin at the image corner): x' = alpha*x/z + c_x, y' = beta*y/z + c_y. It accounts for 2 of the 5 intrinsic degrees of freedom.

## Key Points from Sources

- **cs4756 Lecture 15**

## Related Concepts

- [[Camera Intrinsic Matrix]] (part of) — c_x and c_y occupy the third column of K.
- [[Perspective Projection]] (part of) — The principal point offset is added after the basic f/z projection.
