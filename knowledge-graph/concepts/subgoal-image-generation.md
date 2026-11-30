---
aliases: ["SuSIE", "subgoal synthesis via image editing"]
tags: [hierarchy, imitation-learning, diffusion, robotics]
type: concept
first_seen: cs224r/15
sources:
  - course: cs224r
    lecture: "15"
    timestamps: ["55:53", "56:41", "59:02"]
---
# Subgoal Image Generation

The high-level policy is an image-editing diffusion model that generates a future image (goal image) from the current image and the task. A goal-image-conditioned low level, like a multi-step inverse model, produces actions. It needs no language-segmented demos and can train on unlabeled video, including human videos.

## Key Points from Sources

- **cs224r Lecture 15**

## Related Concepts

- [[Hierarchical Imitation Learning]] (example of) — Image subgoals instead of language
- [[Diffusion Models]] (uses) — The goal-image generator is diffusion-based
