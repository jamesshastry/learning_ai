---
aliases: ["visual tracking", "multi-object tracking", "single-object tracking"]
tags: [tracking, temporal-estimation, multi-object, data-association]
type: concept
first_seen: cs4756/18
sources:
  - course: cs4756
    lecture: "18"
    timestamps: []
---
# Object Tracking

A temporal state estimation task that maintains consistent state estimates across video frames. Single-object tracking: given video {o_t}_{t=0}^{T-1} and initial bounding box b_0, output trajectory {b_t}_{t=0}^{T-1}. Multi-object tracking: given N initial bounding boxes {b_0^i}, output N trajectories {b_t^i} for t=0,...,T. Point tracking: track individual keypoints or pixels by estimating spatio-temporal correspondence — given initial points {x_0^i}, output trajectories {x_t^i}. Challenges specific to tracking: appearance changes, occlusion and missed detections, temporal drift and error accumulation, and data association (matching detections to identities across frames).

## Key Points from Sources

- **cs4756 Lecture 18**

## Related Concepts

- [[Filtering]] (related to) — Kalman filtering is a classical backbone of object trackers, providing the predict-update cycle for bounding box dynamics.
- [[Object Detection]] (related to) — Tracking-by-detection pipelines run a detector per frame and solve data association to link detections.
- [[State Estimation]] (part of) — Tracking is the temporal form of state estimation computing p(s_t | o_{0:t}).
