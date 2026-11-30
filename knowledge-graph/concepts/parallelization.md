---
aliases: ["Sectioning and Voting"]
tags: [workflows, design-patterns, inference-time-scaling]
type: concept
first_seen: cs329z/06
sources:
  - course: cs329z
    lecture: "06"
    timestamps: ["10:35", "11:28"]
---
# Parallelization

A workflow pattern where the program always branches into concurrent calls. Sectioning splits independent work (e.g. a safety classifier running alongside response generation, or scoring all rubric items of an LLM judge at once). Voting runs the same input several times and an aggregator picks the consensus, an inference-time scaling technique.

## Key Points from Sources

- **cs329z Lecture 06**

## Related Concepts

- [[Orchestrator-Worker Pattern]] (contrasts with) — Parallelization has fixed branching, orchestrator-workers decides dynamically
- [[Self-Consistency]] (related to) — Voting over repeated samples is the same idea
