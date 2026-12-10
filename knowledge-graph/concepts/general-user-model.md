---
aliases: ["GUM", "General User Models"]
tags: [user-modeling, memory, computer-use]
type: concept
first_seen: cs329z/19
sources:
  - course: cs329z
    lecture: "19"
    timestamps: ["18:32", "19:47", "21:54", "25:43"]
---
# General User Model

A system (Shaikh et al., UIST 2025) that watches what a user does on screen and builds a local model of them as propositions, short statements about the user with a confidence score. Each step uses an LLM: transcribe screenshots, audit privacy with contextual integrity, propose new propositions, retrieve similar ones, and revise (skip, merge, or update).

## Key Points from Sources

- **cs329z Lecture 19**

## Related Concepts

- [[GUMBO]] (enables) — GUMBO is the assistant built on GUM
- [[Memory Systems (Agentic Systems)]] (related to) — Propositions face the same staleness and conflict problems
- [[Contextual Integrity]] (related to) — Used in the observe-and-audit step
