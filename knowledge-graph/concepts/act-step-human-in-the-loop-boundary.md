---
aliases: ["human in the loop checkpoint", "HITL at the act step"]
tags: [human-in-the-loop, governance, workflow-design]
type: concept
first_seen: agentic-ai-summit-2026/122
sources:
  - course: agentic-ai-summit-2026
    lecture: "122"
    timestamps: ["17:36", "18:04", "25:55"]
---
# Act-Step Human-in-the-Loop Boundary

A placement rule for human approval: let the AI employee complete all reasoning, retrieval, and drafting, and interrupt only at the step that changes state in a real system, so the reviewer sees full notes before acting. Agents are also trained to proactively raise HITL requests when confused.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 122**

## Related Concepts

- [[AI Employee]] (component of) — the standard safety pattern inside Ema's recruiting and regulated workflows
