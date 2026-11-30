---
aliases: ["Deep Dynamics Models for Dexterous Manipulation"]
tags: [case-study, robotics, dexterous-manipulation]
type: concept
first_seen: cs224r/11
sources:
  - course: cs224r
    lecture: "11"
    timestamps: ["1:06:58", "1:10:13", "1:12:40"]
---
# PDDM

Model-based method for five-fingered hand manipulation (24 joints) combining an ensemble of three dynamics networks with a modified CEM planner (reward-weighted soft mean and temporal smoothing), run with MPC. It solved hard tasks like Baoding ball rotation with about 100k timesteps, versus about 500k for SAC and natural policy gradient, and worked on a real hand in about four hours of data.

## Key Points from Sources

- **cs224r Lecture 11**

## Related Concepts

- [[Probabilistic Ensemble Dynamics]] (uses) — Ensemble of three models
- [[Cross-Entropy Method]] (uses) — Modified CEM planner
- [[Model Predictive Control]] (uses) — Replans in the loop of execution
