---
aliases: ["generalization levels", "open-world levels", "three levels of generalization"]
tags: [generalization, taxonomy, open-world]
type: concept
first_seen: cs4756/01
sources:
  - course: cs4756
    lecture: "01"
    timestamps: []
---
# Open-World Generalization Levels

A three-level taxonomy of what a generalizable robot must handle: (1) Environment-Level — new objects, textures, scene layouts (e.g., unseen cleaning tools, new snack packaging seen in a cluttered room environment); (2) Behavior-Level — new tasks or skill compositions (e.g., hammering vs. screwing a nail into a plank); (3) Instruction-Level — new instruction modalities including natural language commands, gamepad input, hand gestures, and demonstration videos. Each level demands different generalization capabilities from the learned model.

## Key Points from Sources

- **cs4756 Lecture 01**

## Related Concepts

- [[Generalizability]] (part of) — This taxonomy decomposes the generalizability challenge into tractable sub-problems
- [[Multi-Task Learning]] (related to) — Behavior-level generalization is closely tied to multi-task and goal-conditioned learning
- [[Goal-Conditioned Reinforcement Learning]] (related to) — Instruction-level generalization is the goal-conditioning problem — conditioning policies on language, video, or gesture
