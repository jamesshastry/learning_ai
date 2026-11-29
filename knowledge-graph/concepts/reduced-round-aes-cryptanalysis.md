---
aliases: ["7-round AES attack", "reduced-round AES"]
tags: [cryptanalysis, aes, security-research]
type: concept
first_seen: agentic-ai-summit-2026/98
sources:
  - course: agentic-ai-summit-2026
    lecture: "98"
    timestamps: ["03:09", "04:23"]
---
# Reduced-Round AES Cryptanalysis

Attacking a shortened variant of AES — seven of the standard ten rounds — as the accepted academic proxy for progress against the full cipher. Brute force costs ~2^128, the 2013 state of the art ~2^99, and the talk's model-derived attack ~2^89, an empirically measured 200-800x speedup. Full AES was not broken.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 98**

## Related Concepts

- [[End-to-End LLM Research]] (instance of) — the flagship demonstration that a model produced a genuine novel result
- [[AES S-Box Scale-and-Shift Structure]] (enabled by) — the attack hinges on this algebraic property of the substitution step
