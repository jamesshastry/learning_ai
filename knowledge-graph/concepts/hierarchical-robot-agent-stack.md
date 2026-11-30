---
aliases: ["agents all the way down"]
tags: [agents, robotics, architecture]
type: concept
first_seen: config-2026/19
sources:
  - course: config-2026
    lecture: "19"
    timestamps: ["12:11", "12:38", "15:13"]
---
# Hierarchical Robot Agent Stack

Ringley's layered view of the robot's software: an agent harness at the top interprets instructions and decomposes tasks, vision-language models ground images in language, vision-language-action models pass that down, and behavior policies enact motion. The top agent must understand the world before it can task the control policy.

## Key Points from Sources

- **config-2026 Lecture 19**

## Related Concepts

- [[Agent Harness]] (uses) — the top layer that makes tasks automatic and repeatable
- [[Vision-Language Model]] (uses) — associates images with language commands
- [[Vision-Language-Action Model]] (uses) — hands semantic understanding to behavior policies
- [[Imitation Learning]] (uses) — the low-level behavior policies
