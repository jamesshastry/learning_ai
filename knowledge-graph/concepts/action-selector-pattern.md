---
aliases: ["Action Selector"]
tags: [defense, design-pattern, security]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: ["01:08:41", "01:09:03", "01:09:21"]
---
# Action-Selector Pattern

Design pattern where the LLM only picks from a fixed list of predefined actions, "like a switch statement that understands natural language." Actions can be templates such as a SQL query with blanks. Results go to the user, not back to the LLM, so malicious data is never read. Safe but very limited.

## Key Points from Sources

- **cs329z Lecture 17**

## Related Concepts

- [[Plan-Then-Execute]] (related to) — Next pattern gives the agent more freedom
- [[Prompt Injection]] (contrasts with) — The model never reads untrusted data
