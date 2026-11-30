---
aliases: ["OPRO", "Large Language Models as Optimizers"]
tags: [prompt-optimization, reflective-optimization, theory]
type: concept
first_seen: cs329z/09
sources:
  - course: cs329z
    lecture: "09"
    timestamps: ["22:12", "23:04", "23:35", "24:04"]
  - course: llm-agents-sp25
    lecture: "01"
    timestamps: []
---
# OPRO (Optimization by PROmpting)

A Google DeepMind method (Yang et al., 2024) that uses an LLM as the optimizer. A meta-prompt lists past instructions with their scores in ascending order and asks the model to write a new, different instruction with a higher score. It surfaced prompts like "Take a deep breath" on PaLM 2. The instructor likens it to just throwing everything at an agent.

## Key Points from Sources

- **cs329z Lecture 09**
- **llm-agents-sp25 Lecture 01**

## Related Concepts

- [[GEPA]] (prerequisite for) — An earlier reflective prompt-search method
- [[Prompt Optimization]] (example of) — LLM-driven prompt search
