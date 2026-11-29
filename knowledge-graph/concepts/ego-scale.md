---
aliases: ["EgoScale"]
tags: [egocentric-video, data-strategy, dexterous-manipulation, imitation-learning]
type: concept
first_seen: agentic-ai-summit-2026/22
sources:
  - course: agentic-ai-summit-2026
    lecture: "22"
    timestamps: ["06:28"]
---
# Ego Scale

Nvidia's data strategy in which 99.9% of training comes from annotated human egocentric video (fine-grained language plus hand poses): 20,000 hours of in-the-wild video pre-training, then 50 hours of mocap-glove data and just 4 hours of teleoperation, producing a pixels-to-22-DoF dexterous hand policy.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 22**

## Related Concepts

- [[Scaling Law for Dexterity]] (enables) — The Ego Scale data mix is what exposed the log-linear video-hours-to-loss relationship.
- [[Neural Scaling Law]] (extends) — Ports the compute/data scaling recipe to physical data by replacing teleop rigs, which Fan argues fundamentally do not scale.
