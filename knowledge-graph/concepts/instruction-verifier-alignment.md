---
aliases: []
tags: [task-design, verification]
type: concept
first_seen: cs329z/10
sources:
  - course: cs329z
    lecture: "10"
    timestamps: ["31:25", "37:53", "48:24"]
---
# Instruction-Verifier Alignment

The requirement that every requirement stated in the instruction is checked by the verifier and vice versa, so an agent that follows the instruction exactly gets full reward. Under-coverage allows false solutions to pass, and extra unstated checks fail correct ones. Keeping instructions concise reduces misalignment.

## Key Points from Sources

- **cs329z Lecture 10**

## Related Concepts

- [[Verifier]] (component of)
- [[Task QA Pipeline]] (related to) — Checked by an agent judge during QA
