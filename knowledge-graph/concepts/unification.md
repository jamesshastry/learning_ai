---
aliases: ["unifier"]
tags: [logic, inference]
type: concept
first_seen: cs221/16
sources:
  - course: cs221
    lecture: "16"
    timestamps: ["58:31", "59:21", "1:00:54"]
---
# Unification

Finding a substitution that makes two formulas equal, or reporting failure. It is generalized equality and recurses over arguments, failing on mismatched predicate or constant symbols. It lets modus ponens match concrete facts like Takes(alice, cs221) against rule patterns like Takes(x, y).

## Key Points from Sources

- **cs221 Lecture 16**

## Related Concepts

- [[Substitution Trick]] (uses) — Produces a substitution theta
- [[Modus Ponens]] (enables) — Required for the first-order version of the rule
