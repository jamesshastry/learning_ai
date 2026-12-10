---
aliases: ["Plan-and-Execute Pattern"]
tags: [defense, design-pattern, security]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: ["01:09:35", "01:10:04", "01:10:39"]
---
# Plan-Then-Execute

Before reading any untrusted data, the LLM writes a fixed plan of tool calls that cannot change. "Send today's schedule to my boss John" becomes read calendar, then email John's fixed address. An injected calendar entry cannot add tool calls or change the recipient, but it can still change the email body.

## Key Points from Sources

- **cs329z Lecture 17**

## Related Concepts

- [[CaMeL]] (part of) — One of CaMeL's two ingredients
- [[Prompt Injection]] (contrasts with) — Limits what injection can do
