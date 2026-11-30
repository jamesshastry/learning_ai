---
aliases: ["prompt attack", "injection attack", "Indirect Prompt Injection", "Direct Prompt Injection", "agent hijacking"]
tags: [security, attacks, LLM, attack, agents, safety, adversarial, application, privacy, prompt-injection]
type: concept
first_seen: cs294-agentic-f25/12
sources:
  - course: cs294-agentic-f25
    lecture: "12"
    timestamps: ["14:44"]
  - course: cs329z
    lecture: "17"
    timestamps: []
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

An attack vector where malicious instructions are embedded in content that agents process (retrieved documents, tool outputs, user messages), causing the agent to execute unintended actions — the agent-safety analog of SQL injection in traditional software.

## Key Points from Sources

- **cs294-agentic-f25 Lecture 12**
- **cs329z Lecture 17**
- **llm-agents-f24 Lecture 12**
- **llm-agents-sp25 Lecture 12**
- **agentic-ai-summit-2026 Lecture 39**

## Related Concepts

- [[Agentic AI Attack Surface]] (exploits) — Prompt injection exploits the boundary between user input and model instructions
- [[Indirect Prompt Injection]] (prerequisite for) — Indirect form arrives via retrieved content
- [[Plan-Then-Execute]] (contrasts with) — Pattern that limits what injected text can trigger
- [[CaMeL]] (contrasts with) — Defense by design against injection
- [[Agent Safety]] (critical threat to) — Prompt injection is one of the most critical agent-specific safety vulnerabilities.
- [[Agentic RAG]] (threatens) — RAG systems are vulnerable to prompt injection through retrieved content.
- [[DataSentinel]] (related to) — DataSentinel provides defense against prompt injection
- [[Agentic AI Attack Surface]] (part of) — Prompt injection is a key component of the agent attack surface
- [[Personal AI]] (contrasts with) — an always-on agent with access to private data maximizes injection blast radius
