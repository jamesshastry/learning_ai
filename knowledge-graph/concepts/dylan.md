---
aliases: ["Dynamic LLM-Agent Network"]
tags: [multi-agent, dynamic-architecture, team-selection]
type: concept
first_seen: cs329z/08
sources:
  - course: cs329z
    lecture: "08"
    timestamps: ["24:54", "26:14", "27:13", "28:13"]
---
# DyLAN

A dynamic multi-agent architecture that selects an agent team. Agents solve a task in a forward pass while scoring how much earlier answers influenced them, then a consensus vote back-propagates credit to give each agent an importance score. The top agents form the team, an LLM drops weak agents at inference, and the run stops early when two-thirds agree.

## Key Points from Sources

- **cs329z Lecture 08**

## Related Concepts

- [[Multi-Agent Orchestration]] (example of) — Learned, domain-specific team rather than a fixed pattern
