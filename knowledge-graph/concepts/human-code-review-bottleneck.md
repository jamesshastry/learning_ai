---
aliases: []
tags: [coding-agents, safety, review]
type: concept
first_seen: cs329z/14
sources:
  - course: cs329z
    lecture: "14"
    timestamps: ["29:45", "41:15", "42:07"]
---
# Human Code Review Bottleneck

AI generates code far faster than humans can read it, so reviewing every line by eye makes the human the bottleneck. Ng relies on tests, guardrails, statistical guarantees and sandboxing; the moderator prefers review until formal guarantees exist and suggests making agents emit shorter, reviewable code. Both agree high-stakes, small codebases still merit human review.

## Key Points from Sources

- **cs329z Lecture 14**

## Related Concepts

- [[Agent Sandbox]] (uses) — Deterministic safety substitute for review
