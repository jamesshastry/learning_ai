---
aliases: ["RMA"]
tags: [robotics, adaptation, locomotion, sim-to-real]
type: concept
first_seen: cs224r/16
sources:
  - course: cs224r
    lecture: "16"
    timestamps: ["01:01:04"]
  - course: cs224r
    lecture: "17"
    timestamps: ["08:45", "11:18", "18:50"]
---
# Rapid Motor Adaptation

A two-phase sim-to-real method for legged robots. A base policy is trained with PPO while seeing a latent encoding of privileged environment parameters, and an adaptation module is then trained to estimate that latent online from recent state-action history. This lets one policy adapt to new terrain, payload or friction in fractions of a second, without fine-tuning on hardware.

## Key Points from Sources

- **cs224r Lecture 16**
- **cs224r Lecture 17**

## Related Concepts

- [[Adaptation in Skill Space]] (contrasts with) — Low-level versus high-level adaptation
- [[Extrinsics Vector]] (uses) — The base policy is conditioned on this latent
- [[Adaptation Module]] (composes) — Phase 2 component that estimates extrinsics at test time
- [[Sim-to-Real Transfer]] (example of) — Zero-shot deployment on a real quadruped
- [[In-Context Learning]] (related to) — Adaptation happens in the forward pass over history
