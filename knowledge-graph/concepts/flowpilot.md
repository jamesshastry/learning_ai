---
aliases: ["flow pilot"]
tags: [waypoint-prediction, foundation-model, deployment, robotics]
type: concept
first_seen: agentic-ai-summit-2026/80
sources:
  - course: agentic-ai-summit-2026
    lecture: "80"
    timestamps: ["06:55", "07:37"]
---
# FlowPilot

The deployed sidewalk navigation system: a single RGB camera stream goes into the model, which outputs waypoints that a controller executes. Handles obstacle collision avoidance and pedestrian interaction in the real world, and transfers across robot embodiments without fine-tuning.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 80**

## Related Concepts

- [[Cross-Embodiment Transfer]] (enables) — the same model runs on legged robots, wheeled-legged robots, and electric wheelchairs
