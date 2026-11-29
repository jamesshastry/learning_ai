---
aliases: ["Simultaneous Localization and Mapping", "SLAM problem"]
tags: [slam, localization, mapping, autonomous-navigation, robot-state]
type: concept
first_seen: cs4756/18
sources:
  - course: cs4756
    lecture: "18"
    timestamps: []
---
# SLAM

The problem of jointly estimating the robot's trajectory (poses) and a map of the environment, given only sensor observations and robot actions — neither poses nor map is known a priori. Inputs: observations {o_t}_{t=0}^{T-1} and robot actions {a_t}_{t=0}^{T-1}. Outputs: robot poses {x_t}_{t=0}^{T-1} and environment map m. Localization assumes the map is known; mapping assumes poses are known; SLAM solves both simultaneously. Classical approaches use Extended Kalman Filters (EKF-SLAM), Rao-Blackwellized particle filters, or graph-based pose-graph optimization. Semantic SLAM extends the map with object categories and affordances, enabling language-grounded navigation (e.g., "Find a microwave").

## Key Points from Sources

- **cs4756 Lecture 18**

## Related Concepts

- [[Filtering]] (related to) — EKF-SLAM applies the Kalman filter to the joint state (pose + map landmarks).
- [[3D Reconstruction]] (related to) — The mapping component of SLAM produces a 3D reconstruction of the environment.
- [[State Estimation]] (part of) — SLAM is the most general temporal state estimation problem for mobile robots.
- [[Probabilistic State Estimation]] (part of) — SLAM is framed as Bayesian inference over the joint distribution of poses and map.
