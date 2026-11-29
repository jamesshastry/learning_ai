---
aliases: ["token exchange", "scoped token"]
tags: [token-exchange, credentials, least-privilege]
type: concept
first_seen: agentic-ai-summit-2026/49
sources:
  - course: agentic-ai-summit-2026
    lecture: "49"
    timestamps: ["03:15"]
---
# Scoped Credential Derivation

The final stage of the funnel: after intent and policy checks pass, AgntID performs a token exchange to issue a smaller-scope token, which the agent then uses for its MCP or CLI tool call.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 49**

## Related Concepts

- [[Just-for-Task Runtime Access]] (component of) — Turns the narrowed decision into an actually reduced credential rather than a policy assertion alone.
