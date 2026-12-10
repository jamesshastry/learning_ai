---
aliases: []
tags: [coding-agents, workflows, swe-bench]
type: concept
first_seen: cs329z/18
sources:
  - course: cs329z
    lecture: "18"
    timestamps: ["01:04:57", "01:05:29", "01:06:02"]
---
# Agentless

A workflow-based approach to SWE-bench (Xia et al., 2024, Lingming Zhang's group at UIUC) that removes the model's step choices and runs fixed phases: localize, repair, validate. It uses classic programming-language tools such as code graphs and ASTs from a language server. It stayed competitive at a fraction of the cost and was long used for reasoning model results.

## Key Points from Sources

- **cs329z Lecture 18**

## Related Concepts

- [[Workflow vs. Agent]] (related to) — Example of the workflow side of the choice
- [[SWE-agent]] (contrasts with) — Fixed phases vs. free agent loop
