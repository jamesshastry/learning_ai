---
aliases: ["task versioning"]
tags: [maintenance, infrastructure]
type: concept
first_seen: cs329z/10
sources:
  - course: cs329z
    lecture: "10"
    timestamps: ["52:42", "53:03", "53:27"]
---
# Semantic Versioning for Tasks

A versioning scheme (x, y, z) for benchmark tasks. x covers agent-facing changes and requires rerunning trials, y covers verifier changes and requires only regrading existing trials, and z covers metadata and allows reusing results. It saves cost by avoiding expensive agent reruns.

## Key Points from Sources

- **cs329z Lecture 10**

## Related Concepts

- [[Task QA Pipeline]] (related to) — Post-release complement to pre-release QA
