---
aliases: ["self distillation"]
tags: [distillation, on-policy, synthetic-data, ensembling]
type: concept
first_seen: cme295/04
sources:
  - course: cme295
    lecture: "04"
    timestamps: ["01:39:31", "01:40:21"]
  - course: cs312
    lecture: "16"
    timestamps: []
---
# Self-Distillation

Distillation where teacher and student have identical architecture and size. Despite claims that training on self-generated data causes collapse, the student beats the teacher (about 3.71 to 3.43 at 300M). It does not stack with ensembling, suggesting it implicitly ensembles the teacher and the fresh student.

## Key Points from Sources

- **cme295 Lecture 04**
- **cs312 Lecture 16**

## Related Concepts

- [[On-Policy Distillation]] (example of) — Removes the need for an external teacher
- [[Distillation]] (example of) — Special case with matched student and teacher
- [[Model Collapse]] (contrasts with) — Improves rather than collapses
- [[Model Ensembling]] (related to) — Equivalent benefit, does not compose
