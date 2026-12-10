---
aliases: ["PrivacyLens"]
tags: [failure-mode, privacy, evaluation]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: ["27:04", "28:44", "29:58", "30:10"]
---
# Privacy Leakage in Agents

Agents share private information while doing a task, even though they judge the same case correctly when asked directly. In the lecture example, John's messenger agent tells job candidate Emily that another candidate's family is not doing well. Simple prompting does not fix it, and a blocking guard model makes the agent useless. A small model that writes case-specific privacy guidance gives a better balance of task success and low leakage.

## Key Points from Sources

- **cs329z Lecture 17**

## Related Concepts

- [[STRIDE]] (related to) — An information disclosure threat
- [[Input and Output Guardrails]] (related to) — A blocking guard stops leaks but hurts utility
- [[Utility-Security Trade-off]] (related to) — Contextual guidance aims for both
