---
aliases: ["keypoint reward", "geometric reward"]
tags: [reward-learning, keypoints, manipulation, robotics]
type: concept
first_seen: cs4756/13
sources:
  - course: cs4756
    lecture: "13"
    timestamps: []
---
# Keypoint-Based Reward

A reward function defined as distances or relations between semantic keypoints on objects and the robot. KETO (Qin et al., ICRA 2018) uses environment, effect, function, and grasp points; reward = distance between keypoints in desired configuration. ReKep (Huang et al. 2024) uses spatio-temporal relational keypoint constraints for manipulation.

## Key Points from Sources

- **cs4756 Lecture 13**

## Related Concepts

- [[Supervised Reward Learning]] (related to) — Keypoint generator trained via self-supervised learning from interactions
- [[Language-Conditioned Reward]] (related to) — Both are learned reward representations replacing hand-coded functions
