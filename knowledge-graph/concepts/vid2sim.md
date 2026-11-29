---
aliases: ["video-to-simulation"]
tags: [gaussian-splatting, world-models, simulation, reinforcement-learning]
type: concept
first_seen: agentic-ai-summit-2026/80
sources:
  - course: agentic-ai-summit-2026
    lecture: "80"
    timestamps: ["04:14", "04:38"]
---
# Vid2Sim

CVPR work from Zhou's lab that takes a video of walking a sidewalk, builds a Gaussian splat reconstruction, and imports the splat into a physics engine to produce a data-driven simulation. Agents trained with reinforcement learning inside it transfer zero-shot to the real world because training and deployment share the same visuals.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 80**

## Related Concepts

- [[Scene-to-Real Gap]] (enables) — closes the gap by using real videos as the source code of the simulator
- [[UrbanVerse]] (extends) — UrbanVerse generalizes Vid2Sim's one-video-one-environment limit
