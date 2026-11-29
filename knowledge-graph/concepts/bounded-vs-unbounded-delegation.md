---
aliases: ["agents are not tools"]
tags: [agent-safety, control-flow, orchestration, reliability]
type: concept
first_seen: agentic-ai-summit-2026/148
sources:
  - course: agentic-ai-summit-2026
    lecture: "148"
    timestamps: ["03:07"]
---
# Bounded vs Unbounded Delegation

The distinction that a tool call is bounded and returns, whereas delegating to an agent is unbounded: it can start an autonomous loop that reasons, asks for clarification, gets stuck, resumes later, or never returns cleanly. Orchestration therefore includes deciding when handing over unbounded control is safe and useful.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 148**

## Related Concepts

- [[Agent Delegation Decision]] (component of) — safety of handover is part of the delegation choice, not just capability
