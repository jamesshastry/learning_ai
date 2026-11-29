---
aliases: ["regression control"]
tags: [regression-testing, agent-optimization]
type: concept
first_seen: agentic-ai-summit-2026/50
sources:
  - course: agentic-ai-summit-2026
    lecture: "50"
    timestamps: ["01:52", "04:00"]
---
# In-Loop Regression Control

Regression checking embedded directly inside the agent optimization loop, so that a change fixing one failure is rejected if it degrades performance on other samples. Contrasted with manual patching where regressions stay hidden.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 50**

## Related Concepts

- [[Vibe-Based Agent Patching]] (contrasts with) — replaces unmeasured manual edits with measured, guarded changes
