---
aliases: ["Cascading Errors"]
tags: [failure-modes, coding-agents, context]
type: concept
first_seen: cs329z/18
sources:
  - course: cs329z
    lecture: "18"
    timestamps: ["47:48", "48:22", "52:27", "52:52"]
---
# Cascading Failures

A failure mode where one early mistake leads to a chain of repeated mistakes, as when a model reads an empty command output as a silent user and keeps redoing the same action, or adds the same extra brace 17 times. SWE-agent reduced it with clearer feedback, a linter that blocks bad edits, and by removing failed actions from the history.

## Key Points from Sources

- **cs329z Lecture 18**

## Related Concepts

- [[Agent-Computer Interface]] (related to) — Harness changes are the first defense
- [[SWE-agent]] (related to) — Observed and treated in SWE-agent
