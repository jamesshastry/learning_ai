---
aliases: ["task proposal model"]
tags: [robotics, vision-language-models, exploration]
type: concept
first_seen: cs224r/16
sources:
  - course: cs224r
    lecture: "16"
    timestamps: ["48:35", "49:23", "50:13"]
---
# Task Proposer

A component that decides which task to practice next, either from a hand-defined task graph or from a model such as a VLM that lists feasible actions in the scene. In SOAR it is followed by an image-editing diffusion model that produces a goal image for the policy to reach. It resembles a hierarchical high-level policy but aims at broad learning, not at a long-term objective.

## Key Points from Sources

- **cs224r Lecture 16**

## Related Concepts

- [[Vision-Language Model]] (uses) — A VLM can describe feasible tasks in a scene
- [[hierarchical_reinforcement_learning]] (contrasts with) — Proposes things to practice rather than subtasks toward a goal
