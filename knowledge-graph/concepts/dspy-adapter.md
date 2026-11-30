---
aliases: ["DSPy Adapters", "chat adapter", "JSON adapter"]
tags: [dspy, structured-output, reliability]
type: concept
first_seen: cs329z/05
sources:
  - course: cs329z
    lecture: "05"
    timestamps: ["13:03", "15:32", "20:11"]
---
# DSPy Adapter

The deterministic (non-LLM) layer in DSPy that converts a signature into a concrete prompt, then parses and validates the model's response against the declared types. The chat adapter is tried first, a JSON adapter is the fallback, custom adapters can be added, and DSPy raises an error if none work.

## Key Points from Sources

- **cs329z Lecture 05**

## Related Concepts

- [[Signatures]] (uses) — Reads the signature to build the prompt format
- [[DSPy]] (component of) — Enforces the signature contract
