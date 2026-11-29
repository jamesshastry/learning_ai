---
aliases: ["f", "effective focal length"]
tags: [camera-models, optics, intrinsic-parameters]
type: concept
first_seen: cs4756/15
sources:
  - course: cs4756
    lecture: "15"
    timestamps: []
---
# Focal Length

The distance f (in meters) from the lens (or pinhole) to the image plane where parallel rays along the optical axis converge to the focal point. In the thin lens equation 1/f = 1/z + 1/z0, it determines the relationship between object distance z and image distance z0. In the pixel-coordinate projection, focal length is absorbed into the effective focal length parameters alpha = f*k and beta = f*l (in pixels), where k and l are the horizontal and vertical pixel densities in pixels/meter. A larger focal length produces greater image magnification.

## Key Points from Sources

- **cs4756 Lecture 15**

## Related Concepts

- [[Camera Intrinsic Matrix]] (part of) — Alpha and beta (focal length times pixel density) appear on the diagonal of K.
- [[Pinhole Camera Model]] (part of) — Focal length is the key geometric parameter of the pinhole/lens camera.
- [[Camera Calibration]] (prerequisite for) — Focal length must be estimated during camera calibration.
