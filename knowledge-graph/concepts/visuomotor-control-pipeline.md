---
aliases: ["classical visuomotor pipeline", "modular control pipeline", "perception-planning-control pipeline"]
tags: [pipeline, classical, control]
type: concept
first_seen: cs4756/19
sources:
  - course: cs4756
    lecture: "19"
    timestamps: []
---
# Visuomotor Control Pipeline

The traditional modular approach that maps an image to an action through a sequence of hand-designed stages: State Estimation, Modeling and Prediction, Planning, and Control. Each stage is a separate module with its own inputs and outputs. Contrasts with end-to-end visuomotor policy learning, which replaces the whole chain with a single learned network.

## Key Points from Sources

- **cs4756 Lecture 19**

## Related Concepts

- [[End-to-End Visuomotor Policy]] (contrasts with) — End-to-end learning replaces the modular pipeline with one trainable network
