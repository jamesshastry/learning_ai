---
aliases: ["intent check", "intent inference"]
tags: [intent-inference, guardrails, agent-security]
type: concept
first_seen: agentic-ai-summit-2026/49
sources:
  - course: agentic-ai-summit-2026
    lecture: "49"
    timestamps: ["00:46", "02:46", "03:00"]
---
# Intent Evaluation

The first enforcement stage, which infers the scope implied by the user's prompt — which object, which operation, which system — and blocks any tool call outside it. For "summarize Google Doc A" this means doc A only, read only, Google Docs only.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 49**

## Related Concepts

- [[Just-for-Task Runtime Access]] (component of) — First of the two narrowing checks that produce a task-scoped grant.
- [[Policy Evaluation]] (contrasts with) — Intent is inferred from the prompt; policy is explicitly authored by the customer.
