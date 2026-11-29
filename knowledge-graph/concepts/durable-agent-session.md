---
aliases: ["durable session"]
tags: [durability, agent-runtime, state-management, resiliency]
type: concept
first_seen: agentic-ai-summit-2026/74
sources:
  - course: agentic-ai-summit-2026
    lecture: "74"
    timestamps: ["09:03"]
---
# Durable Agent Session

A persistent component of a decomposed agent loop that owns context and execution state independently of the compute executing each step, so the agent can survive and recover across sandbox churn.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 74**

## Related Concepts

- [[Sandbox Diversity]] (enables) — separating state from compute is what lets sandboxes be swapped, sized, and reused
