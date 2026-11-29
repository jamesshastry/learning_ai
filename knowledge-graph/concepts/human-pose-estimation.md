---
aliases: ["skeleton estimation", "keypoint detection", "body pose estimation"]
tags: [human-pose, keypoints, skeleton, motion-retargeting, structured-state]
type: concept
first_seen: cs4756/18
sources:
  - course: cs4756
    lecture: "18"
    timestamps: []
---
# Human Pose Estimation

A structured state estimation task that recovers the configuration of a human body from visual observations. The human pose is represented as a set of N keypoints (joints: shoulders, elbows, wrists, hips, knees, ankles, head) and a skeleton encoding connectivity between joints. Single-frame estimation: X_t = f(I_t). Temporal tracking: X_t = f(I_{0:t}). The skeleton imposes physical constraints (bone lengths, joint angle limits) that can be used to regularize predictions. Robotics applications: motion retargeting (mapping human states/actions to robot states/actions) and human-robot interaction (understanding human intent for collaborative tasks).

## Key Points from Sources

- **cs4756 Lecture 18**

## Related Concepts

- [[Pose Estimation]] (related to) — Human pose estimation is a structured variant where the object is a human body with a known kinematic skeleton.
- [[Object Tracking]] (related to) — Human pose tracking extends single-frame estimation across video, analogous to object tracking.
- [[State Estimation]] (part of) — Human pose is a structured low-dimensional state extracted from high-dimensional visual observations.
