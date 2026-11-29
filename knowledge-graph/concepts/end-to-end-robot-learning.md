---
aliases: ["end-to-end learning", "learned policy", "sensorimotor policy"]
tags: [robot-learning, deep-learning, policy]
type: concept
first_seen: cs4756/02
sources:
  - course: cs4756
    lecture: "02"
    timestamps: []
---
# End-to-End Robot Learning

An approach that replaces some or all of the staged robotic pipeline modules with a single neural network trained directly from sensor inputs to motor commands (actuator outputs). Motivated by the success of end-to-end deep learning in computer vision and NLP. Current robot learning has progressed progressively: first replacing state estimation, then planning/control, with the long-term goal of fully end-to-end systems.

## Key Points from Sources

- **cs4756 Lecture 02**

## Related Concepts

- [[Staged Robotic Pipeline]] (contrasts with) — End-to-end learning replaces the hand-engineered staged pipeline
- [[Diffusion Policy]] (related to) — Diffusion Policy is a recent end-to-end learned control architecture
- [[Transformer Policy]] (related to) — Transformer-based policies are a recent large-capacity end-to-end approach
