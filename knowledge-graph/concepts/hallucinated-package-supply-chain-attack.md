---
aliases: ["slopsquatting", "hallucinated artifact attack", "ghost extension attack"]
tags: [supply-chain-security, llm-hallucination, browser-extensions]
type: concept
first_seen: agentic-ai-summit-2026/101
sources:
  - course: agentic-ai-summit-2026
    lecture: "101"
    timestamps: ["02:08", "03:42", "04:17"]
---
# Hallucinated Package Supply Chain Attack

An attack in which an LLM confidently recommends a package, domain, or browser extension that does not exist or was deleted, and an attacker registers that name so the model's own recommendation delivers victims to attacker-controlled code. The talk notes prior instances in PyPI and npm packages and in domain names before extending it to browser extensions.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 101**

## Related Concepts

- [[Hallucination Prone Zone]] (enabled by) — the attack only works where model behavior reliably fabricates names
- [[Browser Extension Attack Surface]] (contrasts with) — no intrusion is needed because the extension itself grants the access
