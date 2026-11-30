---
aliases: ["design system compliance skill"]
tags: [verification, evals, design-systems]
type: concept
first_seen: config-2026/07
sources:
  - course: config-2026
    lecture: "07"
    timestamps: ["17:18", "18:24", "18:35"]
---
# Design System Compliance Check

A skill that walks every component in generated output and checks that it was used and composed with the right properties. It returns per-component ratings and an overall score out of five. In the demo the SAP kit scored 4.7 against a 3.8 publish threshold. Prompt queuing lets it run automatically after generation.

## Key Points from Sources

- **config-2026 Lecture 07**

## Related Concepts

- [[Agent Skill]] (example of) — a design-system-specific verification skill
- [[LLM-as-Judge]] (example of) — a model scores the generated output against a rubric
- [[Prompt-Only Kit Testing]] (related to) — run on the output of the test prompt
