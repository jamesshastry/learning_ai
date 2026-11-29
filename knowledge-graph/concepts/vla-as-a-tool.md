---
aliases: ["VLA tool call", "vision-language-action tool"]
tags: [vla, tool-calling, robot-architecture, agentic-systems]
type: concept
first_seen: agentic-ai-summit-2026/56
sources:
  - course: agentic-ai-summit-2026
    lecture: "56"
    timestamps: ["02:12", "03:22"]
---
# VLA as a Tool

An architectural pattern in which the vision-language-action policy is not the top-level controller but one callable tool under a reasoning VLM. Invoking it makes the robot use its body, with arguments such as `place` selecting the specific physical action.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 56**

## Related Concepts

- [[Tool Trace]] (enabled by) — tool-level decomposition is what makes the trace legible
