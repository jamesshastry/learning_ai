---
aliases: ["Defeating Prompt Injections by Design"]
tags: [defense, security, agents]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: []
---
# CaMeL

Combines the Dual LLM pattern with Plan-Then-Execute. A privileged planner writes code, a quarantined LLM processes untrusted data under a typed schema, and an interpreter tracks a data-flow graph with capabilities to enforce policies. It blocks nearly all AgentDojo attacks with some utility loss, notably on travel tasks.

## Key Points from Sources

- **cs329z Lecture 17**

## Related Concepts

- [[Dual LLM Pattern]] (composes) — Uses privileged and quarantined LLMs
- [[Plan-Then-Execute]] (composes) — Planner fixes the program before data is read
- [[Prompt Injection]] (contrasts with) — Defends by design
