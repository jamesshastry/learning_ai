---
aliases: ["Autonomous Reinforcement Learning benchmark", "EARL"]
tags: [benchmark, robotics, reinforcement-learning]
type: concept
first_seen: cs224r/16
sources:
  - course: cs224r
    lecture: "16"
    timestamps: ["35:19", "35:33"]
---
# EARL Benchmark

A benchmark for autonomous RL (Sharma and Xu et al., ICLR 2022) with tasks such as cup moving and door closing. Training gets a reset only every 200k steps, and evaluation measures policy performance from the initial state distribution. It compares SAC, oracle SAC, R3L, VaPRL, FBRL and MEDAL.

## Key Points from Sources

- **cs224r Lecture 16**

## Related Concepts

- [[Forward-Backward Reinforcement Learning]] (related to) — FBRL is among the evaluated methods
- [[Matching Expert Distributions for Autonomous Learning]] (related to) — MEDAL does best on harder tasks
