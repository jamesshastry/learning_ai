---
aliases: ["robotic grasping", "4-DoF grasp", "grasp prediction", "parallel-jaw grasping"]
tags: [grasping, robotics, 4-dof, end-effector, grasp-detection, manipulation]
type: concept
first_seen: cs4756/16
sources:
  - course: cs4756
    lecture: "16"
    timestamps: []
---
# Grasp Detection

The problem of predicting valid end-effector poses for a robot to robustly pick up an object. For a parallel-jaw gripper, a grasp is parameterized as the pose of the end effector: 6-DoF grasp = [x, y, z, alpha, beta, gamma] or the simplified 4-DoF grasp = [x, y, z, gamma] (yaw only), valid when the gripper approaches along the camera z-axis and orientation is constrained to the image plane. 4-DoF grasp detection is formulated as object detection: region proposal → grasp proposal, class score → success probability, bounding box → grasp orientation. A CNN takes a 227x227 image patch aligned with the candidate grasp and predicts success probability for each discretized yaw bin. 2D detections [x', y', gamma] are lifted to 3D using camera intrinsics and table height: x_c = (x'-c_x)/alpha, y_c = (y'-c_y)/beta, X_camera = z_table * [x_c, y_c, 1]^T, X_robot = R * X_camera + T.

## Key Points from Sources

- **cs4756 Lecture 16**

## Related Concepts

- [[Object Detection]] (related to) — Grasp detection is directly reducible to an object detection formulation
- [[Convolutional Neural Networks]] (prerequisite for) — A CNN backbone predicts grasp success probabilities from image patches
- [[RGB Image Representation]] (prerequisite for) — Grasp detection operates on 2D image patches extracted from RGB or RGB-D images
