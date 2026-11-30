---
aliases: []
tags: [logic, inference]
type: concept
first_seen: cs221/16
sources:
  - course: cs221
    lecture: "16"
    timestamps: ["47:17", "48:05", "48:45"]
---
# Propositionalization

Reducing a first-order knowledge base to propositional logic by turning each atom such as Student(alice) into a monolithic symbol, forall into a conjunction over constants and exists into a disjunction. It is valid under unique names and domain closure, where first-order logic is syntactic sugar for propositional logic.

## Key Points from Sources

- **cs221 Lecture 16**

## Related Concepts

- [[Unique Names and Domain Closure]] (uses) — The two assumptions make the reduction valid
- [[Propositional Logic]] (related to) — Target of the reduction, where model checking applies
- [[Unification]] (contrasts with) — Alternative inference route that avoids grounding everything
