---
aliases: ["agent traces", "tool-use traces", "operation data"]
tags: [agent-data, sft, agent-infrastructure, telemetry, training-data]
type: concept
first_seen: cs329z/11
sources:
  - course: cs329z
    lecture: "11"
    timestamps: ["14:58", "18:00"]
  - course: agentic-ai-summit-2026
    lecture: "18"
    timestamps: ["04:16"]
---
# Agent Trajectory Data

A recording of an agent solving a task as an interleaved sequence of thoughts, actions, and observations, stored like a JSON dialogue. For SFT the model predicts each next action given the prior context. Only thoughts and actions are learned, while the system prompt, task, and tool outputs are context only.

## Key Points from Sources

- **cs329z Lecture 11**
- **agentic-ai-summit-2026 Lecture 18**

## Related Concepts

- [[Supervised Fine-Tuning]] (prerequisite for) — Trajectories are the training data for imitation
- [[RL Environment]] (related to) — Rolling out a model in an environment and logging it yields a trajectory
- [[AI for Data vs. Data for AI]] (instance of) — a concrete example of data that agents both produce and depend on
