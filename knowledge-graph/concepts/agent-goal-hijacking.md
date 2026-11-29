---
aliases: ["goal hijacking", "agent hijacking"]
tags: [agent-security, prompt-injection, owasp, threat-model]
type: concept
first_seen: agentic-ai-summit-2026/99
sources:
  - course: agentic-ai-summit-2026
    lecture: "99"
    timestamps: ["02:42", "03:00"]
---
# Agent Goal Hijacking

OWASP's term for the agentic escalation of prompt injection: untrusted content pulled into an agent's context redirects it to pursue goals the application owner never intended. Because the agent holds tool credentials, the outcome is tool misuse and exploitation rather than merely an off-topic completion.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 99**

## Related Concepts

- [[Blast Radius]] (enables) — hijacking is the mechanism whose damage ceiling blast radius measures
- [[Multimodal Injection]] (enabled by) — images, audio, and screenshots are delivery vectors for the hijack
