---
aliases: ["SAT", "boolean satisfiability"]
tags: [logic, algorithm, complexity]
type: concept
first_seen: cs221/15
sources:
  - course: cs221
    lecture: "15"
    timestamps: ["57:44", "58:19", "01:00:13", "01:02:33"]
---
# Satisfiability

A KB is satisfiable iff M(KB) is non-empty. Entailment, contradiction and contingency reduce to two satisfiability calls, one on KB with not f and one on KB with f. Two calls are required because satisfiability yields one bit while there are three outcomes.

## Key Points from Sources

- **cs221 Lecture 15**

## Related Concepts

- [[Model Checking]] (related to) — Model checking is the task of deciding satisfiability
- [[Entailment]] (enables) — Entailment is decided via unsatisfiability of KB with not f
