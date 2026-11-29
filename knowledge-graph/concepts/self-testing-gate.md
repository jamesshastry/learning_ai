---
aliases: ["self-test gate"]
tags: [benchmark-validity, quality-gates, validators]
type: concept
first_seen: agentic-ai-summit-2026/155
sources:
  - course: agentic-ai-summit-2026
    lecture: "155"
    timestamps: ["05:41"]
---
# Self-Testing Gate

A sanity check that a blank submission always fails and that a reference answer with sabotaged evidence also fails. If either passes, the task or its validator is broken rather than the model being good.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 155**

## Related Concepts

- [[Deterministic vs LLM Validator]] (enables) — catches validators that accept unsupported answers
