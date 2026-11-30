---
aliases: ["modus ponus"]
tags: [logic, inference-rule, inference]
type: concept
first_seen: cs221/15
sources:
  - course: cs221
    lecture: "15"
    timestamps: ["01:05:31", "01:11:24", "01:11:56"]
  - course: cs221
    lecture: "16"
    timestamps: ["11:04", "51:33", "1:01:15"]
---
# Modus Ponens

An inference rule that derives q from p and p implies q. For first-order definite clauses it unifies the facts a1' through ak' with the rule's premises to get theta and derives substitute(b, theta). It is sound but not complete, since disjunctive consequences cannot be derived.

## Key Points from Sources

- **cs221 Lecture 15**
- **cs221 Lecture 16**

## Related Concepts

- [[Forward Inference]] (component of) — The example rule applied repeatedly
- [[Soundness and Completeness]] (example of) — Used as the example of a sound rule
- [[Unification]] (uses) — Needed to match facts against quantified rules
- [[Soundness and Completeness]] (related to) — Sound but not complete, resolution needed for completeness
- [[Definite Clause]] (uses) — Applies to definite clauses
