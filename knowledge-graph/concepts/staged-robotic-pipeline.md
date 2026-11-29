---
aliases: ["classical robotic pipeline", "modular robotic system"]
tags: [architecture, autonomy, pipeline]
type: concept
first_seen: cs4756/02
sources:
  - course: cs4756
    lecture: "02"
    timestamps: []
---
# Staged Robotic Pipeline

The classical decomposition of an autonomous robotic system into four sequential modules: (1) State Estimation — extract robot/environment state from noisy sensor readings; (2) Modeling & Prediction — build models and forecast future states; (3) Planning — determine action sequences to achieve the goal; (4) Control — compute motor commands to execute the plan. Each module has well-defined interfaces.

## Key Points from Sources

- **cs4756 Lecture 02**

## Related Concepts

- [[State Estimation]] (part of) — First stage of the pipeline; bridges sensors to downstream modules
- [[Modeling and Prediction]] (part of) — Second stage; models robot and environment properties
- [[symbolic_planning]] (part of) — Third stage; determines goal-achieving behavior sequences
- [[Robot Control]] (part of) — Fourth stage; translates planned behaviors into motor commands
- [[End-to-End Robot Learning]] (contrasts with) — Robot learning progressively replaces staged modules with learned components
