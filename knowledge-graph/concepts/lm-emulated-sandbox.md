---
aliases: ["ToolEmu"]
tags: [defense, evaluation, red-teaming]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: ["15:09", "01:14:05", "01:14:19"]
---
# LM-Emulated Sandbox

A way to find risks before deployment: an LLM simulates tool execution and state, and another LLM checks the trajectory for risky outcomes, so no real environment is needed. A related approach lets agents search for attacks and defenses in turn to find risks ahead of time. The lecture notes that a sandbox never equals real deployment.

## Key Points from Sources

- **cs329z Lecture 17**

## Related Concepts

- [[Agent Sandbox]] (contrasts with) — Simulated tools rather than real isolated execution
- [[Chain-of-Thought Monitoring]] (related to) — Before-deployment versus during-deployment checks
