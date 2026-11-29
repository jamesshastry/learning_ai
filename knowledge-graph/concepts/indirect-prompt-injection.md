---
aliases: ["tool-output injection", "tool injection", "skill injection", "indirect prompt injection"]
tags: [security, prompt-injection, tool-use, attack-vector, mcp]
type: concept
first_seen: agentic-ai-summit-2026/125
sources:
  - course: agentic-ai-summit-2026
    lecture: "125"
    timestamps: ["02:43"]
  - course: agentic-ai-summit-2026
    lecture: "97"
    timestamps: ["07:08", "09:47"]
---
# Indirect Prompt Injection

Attack class in which the external environment an agent reads carries adversarial instructions: visible planted website reviews, invisible form content, SQL injection through databases, or compromised MCP tools reached when the agent leaves its sandbox.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 125**
- **agentic-ai-summit-2026 Lecture 97**

## Related Concepts

- [[Unauthorized Tool Invocation]] (enables) — injected instructions can drive an agent to call tools outside its sanctioned scope
- [[Agentic Red Teaming]] (enables) — It is a primary strategy the red teaming agent deploys.
