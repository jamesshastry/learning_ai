---
aliases: ["internal coding harness"]
tags: [code-generation, agent-workflows, developer-tooling, temporal]
type: concept
first_seen: agentic-ai-summit-2026/117
sources:
  - course: agentic-ai-summit-2026
    lecture: "117"
    timestamps: ["13:23", "14:14"]
---
# Code Generation Harness

Ironclad's homegrown code-generation system, built on Temporal after benchmarking the Codex and Claude harnesses: it spins up a VM with a near-production environment, generates and tests code there, and emits a review-ready PR for a human or review agent.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 117**

## Related Concepts

- [[Ironclad Agent Framework]] (component of) — the harness is one of the internal systems built on top of the agent platform
