---
aliases: []
tags: [defense, design-pattern, security]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: []
---
# Plan-Then-Execute

Before reading any untrusted data the LLM fixes a plan of allowed tool calls, so an injection cannot force an unplanned tool call. It can still alter the contents of arguments, such as an email body.

## Key Points from Sources

- **cs329z Lecture 17**

## Related Concepts

- [[CaMeL]] (component of) — One of CaMeL's two ingredients
- [[Prompt Injection]] (contrasts with) — Restricts injection's effect
