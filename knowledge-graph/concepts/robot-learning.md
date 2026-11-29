---
aliases: ["robot learning", "ML for robotics", "learning-based robotics"]
tags: [definition, core-concept, ml, robotics]
type: concept
first_seen: cs4756/01
sources:
  - course: cs4756
    lecture: "01"
    timestamps: []
---
# Robot Learning

The application of machine learning techniques to solve robotics problems. Specifically, using methods such as representation learning, imitation learning, reinforcement learning, and dynamics learning to address robotics challenges in perception and control. Distinct from classical robotics in that behaviors are learned from data rather than hand-engineered. Defined formally as: Robot Learning = using Machine Learning to solve Robotics.

## Key Points from Sources

- **cs4756 Lecture 01**

## Related Concepts

- [[Imitation Learning]] (part of) — Imitation learning is one of the primary ML techniques used in robot learning
- [[Reinforcement Learning]] (part of) — RL is another primary ML technique in the robot learning toolkit
- [[Neural Network as Curve Fitting]] (part of) — Representation learning provides the feature extraction underpinning perception
- [[World Model]] (part of) — Dynamics learning enables model-based planning and control
- [[Robot Perception]] (enables) — Robot learning provides the learned models that interpret sensor data
- [[Robot Control]] (enables) — Robot learning produces policies that generate motor commands
- [[Data Flywheel]] (related to) — Robotics lacks the data flywheel that powers internet-scale ML — a key bottleneck
