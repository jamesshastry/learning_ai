---
aliases: ["Guard Models", "Guard Model", "guardrails"]
tags: [defense, guardrails, safety, trustworthy-ai, patient-safety]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: ["29:58", "01:05:43", "01:06:12", "01:06:49"]
  - course: agentic-ai-summit-2026
    lecture: "93"
    timestamps: ["08:22"]
---
# Input and Output Guardrails

Filtering what goes into and out of the agent, for example with Llama Guard, along with data filtering, auditing the agent's thoughts and decisions, and training agents to spot attacks. The lecture calls these reasonable but not robust: they are usually tested on a fixed set of known attacks, and a blocking guard can make an agent useless (refusing to share even a meeting time).

## Key Points from Sources

- **cs329z Lecture 17**
- **agentic-ai-summit-2026 Lecture 93**

## Related Concepts

- [[Adaptive Attacks]] (contrasts with) — Adaptive attacks break many filters
- [[Chain-of-Thought Monitoring]] (related to) — Runtime monitoring companion
