---
aliases: ["adaptive tool trade-off"]
tags: [agentic-systems, tool-use, simulation, cost-aware-reasoning]
type: concept
first_seen: agentic-ai-summit-2026/68
sources:
  - course: agentic-ai-summit-2026
    lecture: "68"
    timestamps: ["02:42", "04:20"]
---
# Adaptive Reasoning Loop

An agent control loop that adaptively interweaves cheap internal reasoning and memory retrieval with invocations of expensive scientific simulators that may run for days, rather than assuming uniform tool cost.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 68**

## Related Concepts

- [[Simulation as World Model]] (enabled by) — the expensive branch of the trade-off is a simulator call
- [[Defrost]] (component of) — Defrost orchestrates simulators and forecasters through this loop
