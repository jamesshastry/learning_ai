---
aliases: ["truth evaluation function", "interpret function"]
tags: [logic, semantics, recursion]
type: concept
first_seen: cs221/15
sources:
  - course: cs221
    lecture: "15"
    timestamps: ["14:34", "15:57", "19:10"]
  - course: cs221
    lecture: "16"
    timestamps: ["36:55", "37:53", "41:07"]
---
# Interpretation Function

The function that takes a formula and a model (plus a substitution for variables) and returns a truth value, defined recursively. Terms are interpreted to objects by lookup, atomic formulas by looking up the predicate's truth table, connectives as in propositional logic, and quantifiers by iterating over all domain objects.

## Key Points from Sources

- **cs221 Lecture 15**
- **cs221 Lecture 16**

## Related Concepts

- [[Logical Model]] (uses) — Evaluates formulas in a model
- [[Syntax and Semantics]] (related to) — Connects formulas (syntax) to models (semantics)
- [[First-Order Model]] (uses) — Evaluates formulas in a model's domain and interpretation
- [[Universal and Existential Quantifiers]] (uses) — Forall iterates with all, exists with any over the domain
