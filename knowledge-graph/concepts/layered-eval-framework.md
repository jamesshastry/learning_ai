---
aliases: ["L0-L3 evals", "four-layer eval framework"]
tags: [layered-evals, metrics, debuggability]
type: concept
first_seen: agentic-ai-summit-2026/133
sources:
  - course: agentic-ai-summit-2026
    lecture: "133"
    timestamps: ["03:48", "04:52", "07:31"]
---
# Layered Eval Framework

A four-level evaluation stack — L0 business KPIs, L1 black-box task success, L2 component evals on subtasks, L3 diagnostics — kept separate but causally linked, with L1 as the operational center teams iterate against.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 133**

## Related Concepts

- [[Evals-First Development]] (instance of) — the framework operationalizes the eval-first philosophy
- [[Hybrid Graders]] (enabled by) — each layer needs graders of different kinds to be scored
