---
aliases: ["head-mounted camera agent eval"]
tags: [agent-evaluation, prototyping, ai-product-design]
type: concept
first_seen: config-2026/19
sources:
  - course: config-2026
    lecture: "19"
    timestamps: ["15:29", "16:05", "16:20", "16:56"]
---
# Human-as-Robot Proxy Evaluation

A cheap, robot-free way to evaluate the top-level agent's world knowledge and its ability to decompose an instruction into discrete steps. The designer wears a forehead camera and performs a task (stacking MagnaTiles) while a system prompt tells the agent it is a cube-stacking robot that may see human arms and should ignore that. It runs as a small web app built through conversation.

## Key Points from Sources

- **config-2026 Lecture 19**

## Related Concepts

- [[Agent Evaluation]] (example of) — an eval rig for the agent layer of a robot
- [[Task Decomposition]] (uses) — the capability under test
- [[Embodiment Gap]] (related to) — tolerates human arms in place of robot arms
