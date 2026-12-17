---
aliases: ["randomization", "parameter randomization", "sim randomization", "physics randomization"]
tags: [robotics, sim-to-real, reinforcement-learning, robustness, generalization, robot-learning, simulation, reality-gap, transfer]
type: concept
first_seen: cs224r/17
sources:
  - course: cs224r
    lecture: "17"
    timestamps: ["09:32", "18:32"]
  - course: cs312
    lecture: "20"
    timestamps: []
  - course: cs4756
    lecture: "02"
    timestamps: []
  - course: cs4756
    lecture: "14"
    timestamps: []
---
# Domain Randomization

A sim-to-real transfer technique that randomizes simulation parameters (object masses, friction coefficients, visual textures, lighting, camera poses) during training to make policies robust to distribution shift. Forces the policy to learn behaviors that work across a range of simulated environments, improving generalization to the real world.

## Key Points from Sources

- **cs224r Lecture 17**
- **cs312 Lecture 20**
- **cs4756 Lecture 02**
- **cs4756 Lecture 14**

## Related Concepts

- [[Sim-to-Real Transfer]] (component of) — Standard transfer ingredient
- [[System Identification]] (contrasts with) — Alternative that estimates parameters explicitly
- [[Out-of-Distribution Generalization]] (related to) — Varied starts helped near the noise the agent had seen
- [[Simulation for Robot Learning]] (related to) — Domain randomization is applied within simulation to improve sim-to-real transfer
- [[Scene-to-Real Gap]] (related to) — Domain randomization addresses the reality gap by training on diverse simulations
- [[Automatic Environment Generation]] (related to) — Automatic generation of diverse environments supports domain randomization
