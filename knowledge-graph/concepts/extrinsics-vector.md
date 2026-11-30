---
aliases: ["environmental factor latent", "extrinsics"]
tags: [robotics, representation]
type: concept
first_seen: cs224r/17
sources:
  - course: cs224r
    lecture: "17"
    timestamps: ["09:57", "26:04"]
---
# Extrinsics Vector

A low-dimensional latent (about 8 dimensions) produced by an environmental factor encoder from privileged parameters such as mass, center of mass, friction, terrain height and motor strength (17 to 18 raw values). The base policy is conditioned on it. It is available in simulation but unknown on hardware, so it must be estimated.

## Key Points from Sources

- **cs224r Lecture 17**

## Related Concepts

- [[Adaptation Module]] (prerequisite for) — The module regresses this target
- [[Domain Randomization]] (uses) — The parameters are randomized during training
