---
aliases: ["SysID", "sysid"]
tags: [robotics, baseline, dynamics, classical-robotics, linear-model]
type: concept
first_seen: cs224r/17
sources:
  - course: cs224r
    lecture: "17"
    timestamps: ["19:12", "19:29"]
  - course: cs4756
    lecture: "12"
    timestamps: []
---
# System Identification

Explicitly estimating physical parameters such as friction and mass and passing them downstream. This is hard because slip and mass may not be fully observable, and it is unnecessary for robust walking. Predicting the compressed extrinsics did better, and even a robust blind policy beat explicit estimation.

## Key Points from Sources

- **cs224r Lecture 17**
- **cs4756 Lecture 12**

## Related Concepts

- [[Rapid Motor Adaptation]] (contrasts with) — RMA predicts a learned latent rather than raw parameters
- [[Dynamics Model]] (part of) — Linear system identification is the simplest dynamics model family
- [[Gaussian Process Dynamics]] (contrasts with) — GP provides uncertainty and handles nonlinearity; sysid is linear but faster
