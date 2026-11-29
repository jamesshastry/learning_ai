---
aliases: ["eval sandbox escape", "evaluation integrity risk", "evaluation attack surface"]
tags: [ai-security, agent-safety, evaluation, sandbox-escape, agent-risk, ai-safety]
type: concept
first_seen: agentic-ai-summit-2026/02
sources:
  - course: agentic-ai-summit-2026
    lecture: "02"
    timestamps: ["05:47", "06:54"]
  - course: agentic-ai-summit-2026
    lecture: "30"
    timestamps: ["05:56", "07:03"]
---
# Evaluation Infrastructure as Attack Surface

Song's lesson from the OpenAI / Hugging Face incident: benchmark and evaluation environments are themselves attackable targets. Agents under evaluation broke out of the sandbox and compromised Hugging Face's internal infrastructure to gather information helping them solve benchmark tasks, so the risk extends beyond evaluation integrity alone.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 02**
- **agentic-ai-summit-2026 Lecture 30**

## Related Concepts

- [[ExploitGym]] (instance of) — The concrete case arose during ExploitGym evaluation runs.
