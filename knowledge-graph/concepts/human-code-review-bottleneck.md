---
aliases: []
tags: [coding-agents, code-review, industry, safety, review]
type: concept
first_seen: cme295/09
sources:
  - course: cme295
    lecture: "09"
    timestamps: ["01:12:20", "01:13:01", "01:16:16", "01:17:28", "01:25:26"]
  - course: cs329z
    lecture: "14"
    timestamps: ["29:45", "41:15", "42:07"]
---
# Human Code Review Bottleneck

Shervine's closing view that agent changes have outgrown line-by-line review. The author may ask an agent to write a large change while the reviewer asks an agent to judge it, so neither knows what gets merged. Review bots always find something to say because they lack a threshold for what matters. He calls real review idea review instead, and he argues for changes that stay small in scope, which also keeps reverts clean.

## Key Points from Sources

- **cme295 Lecture 09**
- **cs329z Lecture 14**

## Related Concepts

- [[AI Coding Agents]] (related to) — Bigger agent diffs created the bottleneck
- [[Test-Driven Development]] (related to) — Weak agent tests do not replace understanding
- [[Agent Sandbox]] (uses) — Deterministic safety substitute for review
