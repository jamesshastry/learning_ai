---
aliases: ["restricted agent sandbox"]
tags: [sandboxing, security, agent-safety, infrastructure]
type: concept
first_seen: agentic-ai-summit-2026/147
sources:
  - course: agentic-ai-summit-2026
    lecture: "147"
    timestamps: ["03:08", "04:45"]
---
# Untrusted Agent Execution Environment

The constrained runtime for agent-generated code: no egress, no access to credentials, unprivileged mode, read-only data access, and all communication routed through proxies using the agent's own identity. Reflects the shift that human-written code is trusted by default while agent-written code is not.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 147**

## Related Concepts

- [[Warm GPU Pod Pool]] (component of) — the warm pool itself is locked down the same way
