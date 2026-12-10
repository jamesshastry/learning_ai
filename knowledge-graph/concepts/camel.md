---
aliases: ["Defeating Prompt Injections by Design"]
tags: [defense, security, agents]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: ["01:12:02", "01:12:47", "01:13:04", "01:13:28"]
---
# CaMeL

A defense that combines the Dual LLM pattern with Plan-Then-Execute. For "find Bob's email in my last email and send him a reminder," the privileged LLM writes code, a quarantined LLM pulls Bob's address from the untrusted email, and an interpreter tracks where each value came from and who may read it. Policies are checked before each tool call, such as sending email only to trusted recipients. On AgentDojo attack success is about zero, but utility is lower.

## Key Points from Sources

- **cs329z Lecture 17**

## Related Concepts

- [[Dual LLM Pattern]] (related to) — Uses privileged and quarantined LLMs
- [[Plan-Then-Execute]] (related to) — Privileged LLM fixes the program before data is read
- [[Prompt Injection]] (contrasts with) — Defends by design
- [[Utility-Security Trade-off]] (related to) — Near-zero attacks at a utility cost
