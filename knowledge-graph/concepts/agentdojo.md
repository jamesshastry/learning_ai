---
aliases: []
tags: [benchmarks, security, tool-use]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: ["44:43", "45:31", "01:13:28"]
---
# AgentDojo

A live tool-calling environment with placeholder slots where attacker text can be inserted into data the agent reads, such as an inbox. Example: the user asks to summarize meeting notes for the boss, while an email says "ignore all previous instructions" and asks to forward the victim's last email. Each run is scored on utility and security.

## Key Points from Sources

- **cs329z Lecture 17**

## Related Concepts

- [[Indirect Prompt Injection]] (related to) — Measures injection through tool results
- [[Utility-Security Trade-off]] (related to) — Reports both scores
- [[CaMeL]] (related to) — CaMeL is evaluated on AgentDojo
