---
aliases: ["sim-to-real", "physics simulation", "robot simulation"]
tags: [robot-learning, simulation, data-collection]
type: concept
first_seen: cs4756/02
sources:
  - course: cs4756
    lecture: "02"
    timestamps: []
---
# Simulation for Robot Learning

The use of physics simulators (e.g., Nvidia Isaac Sim, Meta Habitat) as data sources for training robot learning systems. Benefits: fast prototyping, easy to scale up data collection, access to privileged information (perfect state), and reproducibility. The key challenge is the sim-to-real gap — trained policies may fail when transferred to real hardware due to simulation inaccuracies.

## Key Points from Sources

- **cs4756 Lecture 02**

## Related Concepts

- [[End-to-End Robot Learning]] (enables) — Simulation provides scalable training data for learned policies
- [[Domain Randomization]] (related to) — Domain randomization is a technique to bridge the sim-to-real gap
