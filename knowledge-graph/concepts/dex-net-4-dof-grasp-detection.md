---
aliases: ["Dex-Net 2.0", "4-DoF grasp detection"]
tags: [grasping, depth-image, robot-manipulation, visuomotor-control]
type: concept
first_seen: cs4756/17
sources:
  - course: cs4756
    lecture: "17"
    timestamps: []
---
# Dex-Net 4-DoF Grasp Detection

A grasping system (Mahler et al., RSS 2017) that predicts the probability of grasp success from depth images using a CNN. A 4-DoF grasp is parameterized as g = (x, y, z, gamma), where (x, y, z) is the 3D grasp position and gamma is the in-plane rotation angle of the gripper. The pipeline proposes grasp candidates over a depth image, aligns and crops a depth patch around each candidate, and scores each with a CNN trained on simulated data. The grasp with highest score is deprojected to 3D for execution. Training on simulated depth data incurs smaller covariate shift than RGB because depth images are less sensitive to texture and lighting variations.

## Key Points from Sources

- **cs4756 Lecture 17**

## Related Concepts

- [[Depth Image]] (part of) — Depth images are the primary input modality for Dex-Net 2.0, enabling absolute 3D height estimation without table-distance priors.
- [[6-DoF Grasp Detection]] (contrasts with) — 4-DoF grasps assume near-planar geometry; 6-DoF grasps parameterize full orientation [x,y,z,alpha,beta,gamma] for arbitrary approach angles.
