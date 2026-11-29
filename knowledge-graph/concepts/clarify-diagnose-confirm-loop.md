---
aliases: ["clarify diagnose confirm"]
tags: [agent-architecture, production-agents]
type: concept
first_seen: agentic-ai-summit-2026/134
sources:
  - course: agentic-ai-summit-2026
    lecture: "134"
    timestamps: ["01:06"]
---
# Clarify-Diagnose-Confirm Loop

The control loop adopted for the Redis diagnostic agent, needed because queries are context-dependent and the agent must first determine what is missing from the user's request before diagnosing and confirming a fix.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 134**

## Related Concepts

- [[Diagnostic Playbook]] (component of) — the playbook router supplies the diagnose step's knowledge access path
