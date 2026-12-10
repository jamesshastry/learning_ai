---
aliases: ["Privileged and Quarantined LLM", "Dual LLM"]
tags: [defense, design-pattern, security]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: ["49:33", "01:10:51", "01:11:26", "01:11:47"]
---
# Dual LLM Pattern

A privileged LLM has tools but never reads untrusted data. A quarantined LLM reads untrusted data but has no tools. The quarantined model's outputs are stored as variables in symbolic memory, and the privileged model passes them by name ("send an email whose body is $VAR1") without looking inside. The model that can act never sees the injection, and the model that sees it cannot act.

## Key Points from Sources

- **cs329z Lecture 17**

## Related Concepts

- [[CaMeL]] (part of) — Core ingredient of CaMeL
- [[Prompt Injection]] (contrasts with) — Separates reading from acting
