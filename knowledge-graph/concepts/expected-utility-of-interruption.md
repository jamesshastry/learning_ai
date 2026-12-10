---
aliases: ["GUMBO Trigger Condition", "Interruption Utility Rule"]
tags: [decision-theory, timing, proactive-agents]
type: concept
first_seen: cs329z/19
sources:
  - course: cs329z
    lecture: "19"
    timestamps: ["23:14", "23:47", "25:14"]
---
# Expected Utility of Interruption

Interrupt only if E[U_interrupt] > E[U_no_interrupt]. E[U_interrupt] = P(tau) * B + (1 - P(tau)) * (-C_FP), and E[U_no_interrupt] = P(tau) * (-C_FN). P(tau) is confidence the suggestion is useful, B the benefit of finishing it, C_FP the cost of an unhelpful interruption, and C_FN the cost of missing a helpful one. An LLM user model can now estimate each term, avoiding separate feature-engineered models that compound errors.

## Key Points from Sources

- **cs329z Lecture 19**

## Related Concepts

- [[Mixed-Initiative Interaction]] (part of) — Formalizes the act-or-not utility table
- [[Interrupt Gate]] (enables) — Gives the gate a quantitative rule
