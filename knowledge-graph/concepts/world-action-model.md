---
aliases: ["WAM", "world action models", "WAMs", "world-action model"]
tags: [robotics, world-models, video-diffusion, policy-learning, motor-control]
type: concept
first_seen: agentic-ai-summit-2026/22
sources:
  - course: agentic-ai-summit-2026
    lecture: "22"
    timestamps: ["03:23", "11:34"]
  - course: agentic-ai-summit-2026
    lecture: "26"
    timestamps: ["04:27", "05:01"]
---
# World Action Model

A robot policy built by taking a pre-trained video diffusion world model and having it jointly decode future video and future actions, so the robot "dreams" the next few seconds and acts on that dream, replanning and re-dreaming on the fly when the scene is perturbed.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 22**
- **agentic-ai-summit-2026 Lecture 26**

## Related Concepts

- [[Physical Turing Test]] (enables) — Fan frames world action models as setting the floor of total robot intelligence en route to the physical Turing test.
- [[Test-Time Training]] (enabled by) — TTT extends the WAM's short dreaming horizon into minutes of usable memory.
- [[World Model]] (instance of) — A WAM is a world model specialized for control at the motor-skill level.
- [[Vision-Language-Action Model]] (contrasts with) — Panel frames WAM as system 1 and VLA as system 2, not as replacements.
