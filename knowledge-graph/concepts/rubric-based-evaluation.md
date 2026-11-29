---
aliases: ["rubric grading", "structured criteria evaluation"]
tags: [evaluation, benchmarks, knowledge-work, methodology, training]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["01:19:17", "01:20:30"]
  - course: cs294-agentic-f25
    lecture: "05"
    timestamps: ["08:27"]
---
# Rubric-Based Evaluation

Projecting an open-ended artifact (e.g., an Excel model or report) onto measurable properties and checking each against a golden set, typically with an LLM judge, then aggregating the per-property scores. Used for knowledge-work benchmarks. Hard-to-define aspects like presentation quality fall back to pairwise comparison.

## Key Points from Sources

- **cme295 Lecture 07**
- **cs294-agentic-f25 Lecture 05**

## Related Concepts

- [[LLM-as-a-Judge]] (uses) — The judge checks each rubric property
- [[LLM-as-Judge]] (provides input for) — Rubrics structure the grading process for LLM or human judges
- [[Data Synthesis]] (enables) — High-quality rubrics on seed examples enable scalable synthetic data generation
