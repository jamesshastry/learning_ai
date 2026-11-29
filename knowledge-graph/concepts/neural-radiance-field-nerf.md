---
aliases: ["NeRF", "neural implicit representation", "implicit neural scene representation"]
tags: [implicit-representation, neural-rendering, novel-view-synthesis, 3d-vision]
type: concept
first_seen: cs4756/17
sources:
  - course: cs4756
    lecture: "17"
    timestamps: []
---
# Neural Radiance Field (NeRF)

A method for representing a 3D scene as a continuous implicit function F_theta: (x, y, z, theta, phi) -> (c, sigma), where (x, y, z) is a 3D position, (theta, phi) is a viewing direction, c = (r, g, b) is the emitted radiance, and sigma is the volume density. The function is parameterized by an MLP with weights theta. Novel views are synthesized by casting camera rays through the scene, sampling points along each ray, querying the MLP, and integrating color via the volume rendering equation: C(r) = integral T(t) * sigma(r(t)) * c(r(t), d) dt, where T(t) = exp(-integral_{t_n}^{t} sigma(r(s)) ds) is the accumulated transmittance. NeRF is trained purely from posed 2D images by minimizing photometric reconstruction loss. It produces continuous, differentiable 3D representations without explicit mesh or voxel reconstruction.

## Key Points from Sources

- **cs4756 Lecture 17**

## Related Concepts

- [[3D Representations]] (contrasts with) — NeRF is a continuous implicit representation requiring no explicit 3D geometry; point clouds are explicit discrete sets of 3D points.
- [[Voxel]] (contrasts with) — NeRF avoids the O(n^3) memory cost and discretization artifacts of voxels by representing density and color as a continuous function.
