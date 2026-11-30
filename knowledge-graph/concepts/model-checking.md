---
aliases: ["SAT solving"]
tags: [logic, algorithm, solver]
type: concept
first_seen: cs221/15
sources:
  - course: cs221
    lecture: "15"
    timestamps: ["01:00:46", "01:01:11", "01:02:22", "01:02:33"]
---
# Model Checking

The task of determining whether a KB is satisfiable, given a KB and returning whether it has a model. In the lecture it is done with the Z3 solver, which returns sat plus a witness model. SAT solving is NP-complete in the worst case yet decades of heuristics such as DPLL and conflict-driven clause learning scale it to huge instances.

## Key Points from Sources

- **cs221 Lecture 15**

## Related Concepts

- [[Satisfiability]] (related to) — Computes satisfiability
- [[Propositional Logic]] (uses) — Applied to propositional KBs
