---
aliases: ["robot thinking models", "test-time compute for robots"]
tags: [test-time-compute, reasoning, robotics]
type: concept
first_seen: agentic-ai-summit-2026/21
sources:
  - course: agentic-ai-summit-2026
    lecture: "21"
    timestamps: ["02:48", "04:08"]
---
# Embodied Test-Time Compute

Spending extra inference-time reasoning inside a robot policy before acting. Beyond solving harder problems, it converts an unfamiliar command into steps that fall inside the robot's training distribution; the thinking trace is regenerated every few seconds during execution.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 21**

## Related Concepts

- [[In-Distribution Task Decomposition]] (enables) — the main mechanism by which reasoning helps embodied models
