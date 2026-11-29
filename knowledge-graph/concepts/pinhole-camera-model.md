---
aliases: ["pinhole camera", "camera obscura model"]
tags: [camera-models, optics, computer-vision]
type: concept
first_seen: cs4756/15
sources:
  - course: cs4756
    lecture: "15"
    timestamps: []
---
# Pinhole Camera Model

A simplified camera model in which a single pinhole restricts light from each scene point to exactly one ray, ensuring that each film (sensor) position receives light from exactly one scene direction. This produces a sharp image at the cost of low light throughput. The model introduces the focal length f as the distance from the pinhole to the film. For an ideal pinhole, a 3D point P = [x, y, z]^T in the camera frame projects to image coordinates x' = f*x/z, y' = f*y/z. Modern cameras use lenses to gather more light while preserving the sharp-projection property of the pinhole model.

## Key Points from Sources

- **cs4756 Lecture 15**

## Related Concepts

- [[Perspective Projection]] (enables) — The pinhole geometry directly produces perspective (divide-by-depth) projection.
- [[Focal Length]] (part of) — The focal length f is the defining geometric parameter of the pinhole model.
- [[Lens Model]] (contrasts with) — Lenses gather more light than pinholes while approximating the same projection geometry for distant objects.
