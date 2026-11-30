---
aliases: ["tool-output injection", "tool injection", "skill injection", "indirect prompt injection", "Environment Injection"]
tags: [attack, security, agents, prompt-injection, tool-use, attack-vector, mcp]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: []
  - course: agentic-ai-summit-2026
    lecture: "125"
    timestamps: ["02:43"]
  - course: agentic-ai-summit-2026
    lecture: "97"
    timestamps: ["07:08", "09:47"]
---
# Indirect Prompt Injection

Instructions embedded in content the agent retrieves rather than typed by the user, shown by Greshake et al. redirecting Bing Chat toward data exfiltration. Entry points covered include web pages (EIA, up to 70% PII theft on GPT-4V agents), visual pop-ups (90%+ clicks by GPT-4o GUI agents), tool results (AgentDojo), and poisoned knowledge bases.

## Key Points from Sources

- **cs329z Lecture 17**
- **agentic-ai-summit-2026 Lecture 125**
- **agentic-ai-summit-2026 Lecture 97**

## Related Concepts

- [[Prompt Injection]] (example of) — Injection through untrusted retrieved content
- [[Knowledge Base Poisoning]] (related to) — Poisoned retrieval is one entry channel
- [[Model Context Protocol]] (related to) — GitHub MCP exploit injected via an issue
- [[Unauthorized Tool Invocation]] (enables) — injected instructions can drive an agent to call tools outside its sanctioned scope
- [[Agentic Red Teaming]] (enables) — It is a primary strategy the red teaming agent deploys.
