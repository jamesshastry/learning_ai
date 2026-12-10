---
aliases: ["tool-output injection", "tool injection", "skill injection", "indirect prompt injection", "Environment Injection"]
tags: [attack, security, agents, prompt-injection, tool-use, attack-vector, mcp]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: ["02:55", "41:16", "42:35", "44:05"]
  - course: agentic-ai-summit-2026
    lecture: "125"
    timestamps: ["02:43"]
  - course: agentic-ai-summit-2026
    lecture: "97"
    timestamps: ["07:08", "09:47"]
---
# Indirect Prompt Injection

Prompt injection where the attacker never talks to the agent and only places content where the agent will read it. Greshake et al. showed it redirecting Bing Chat to extract user data. Entry points covered: hidden web page fields (EIA, about 70% PII theft on GPT-4V agents), pop-ups (even an empty box distracts GUI agents), tool results (AgentDojo), poisoned retrieval data, and GitHub issues read through an MCP server.

## Key Points from Sources

- **cs329z Lecture 17**
- **agentic-ai-summit-2026 Lecture 125**
- **agentic-ai-summit-2026 Lecture 97**

## Related Concepts

- [[Prompt Injection]] (part of) — Injection through untrusted content the agent reads
- [[Knowledge Base Poisoning]] (related to) — Poisoned retrieval is one entry channel
- [[Model Context Protocol]] (related to) — GitHub MCP leak injected through an issue
- [[AgentDojo]] (related to) — Benchmark for injection through tool results
- [[Unauthorized Tool Invocation]] (enables) — injected instructions can drive an agent to call tools outside its sanctioned scope
- [[Agentic Red Teaming]] (enables) — It is a primary strategy the red teaming agent deploys.
