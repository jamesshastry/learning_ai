---
aliases: ["Privileged and Quarantined LLM"]
tags: [defense, design-pattern, security]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: []
---
# Dual LLM Pattern

A privileged LLM holds tools but never sees untrusted data. A quarantined LLM reads untrusted data without tool access, and its results sit in symbolic memory the privileged LLM handles only by reference.

## Key Points from Sources

- **cs329z Lecture 17**

## Related Concepts

- [[CaMeL]] (component of) — Dual LLM is a core ingredient of CaMeL
