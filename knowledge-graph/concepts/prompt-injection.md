---
aliases: ["prompt attack", "injection attack", "Indirect Prompt Injection", "Direct Prompt Injection", "agent hijacking"]
tags: [safety, security, tool-use, attacks, LLM, attack, agents, adversarial, application, privacy, prompt-injection]
type: concept
first_seen: cmu-agents-f26/13
sources:
  - course: cmu-agents-f26
    lecture: "13"
    timestamps: ["08:47", "09:17"]
  - course: cs294-agentic-f25
    lecture: "12"
    timestamps: ["14:44"]
  - course: cs329z
    lecture: "17"
    timestamps: ["40:10", "40:24", "41:01"]
  - course: llm-agents-f24
    lecture: "12"
    timestamps: ["35:00", "38:00"]
  - course: llm-agents-sp25
    lecture: "12"
    timestamps: ["15:20", "22:45"]
  - course: agentic-ai-summit-2026
    lecture: "39"
    timestamps: ["03:29"]
---
# Prompt Injection

Untrusted content (web pages, emails, documents, tool results) contains instructions that the agent follows instead of the user's, leading to an action no one authorized. The root problem is that the model sees all text in one context and cannot reliably tell the user's words apart from outside content. Agents make it worse because their output is executed through tools.

## Key Points from Sources

- **cmu-agents-f26 Lecture 13**
- **cs294-agentic-f25 Lecture 12**
- **cs329z Lecture 17**
- **llm-agents-f24 Lecture 12**
- **llm-agents-sp25 Lecture 12**
- **agentic-ai-summit-2026 Lecture 39**

## Related Concepts

- [[Least Permission]] (related to) — Narrow permissions limit what injected instructions can reach.
- [[Agentic AI Attack Surface]] (exploits) — Prompt injection exploits the boundary between user input and model instructions
- [[Indirect Prompt Injection]] (related to) — The main form for agents, through content the agent reads
- [[Plan-Then-Execute]] (contrasts with) — Pattern that limits what injected text can trigger
- [[CaMeL]] (contrasts with) — Defense by design against injection
- [[Utility-Security Trade-off]] (related to) — Injection defenses are scored on both axes
- [[Agent Safety]] (critical threat to) — Prompt injection is one of the most critical agent-specific safety vulnerabilities.
- [[Agentic RAG]] (threatens) — RAG systems are vulnerable to prompt injection through retrieved content.
- [[DataSentinel]] (related to) — DataSentinel provides defense against prompt injection
- [[Agentic AI Attack Surface]] (part of) — Prompt injection is a key component of the agent attack surface
- [[Personal AI]] (contrasts with) — an always-on agent with access to private data maximizes injection blast radius
