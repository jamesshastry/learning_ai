---
aliases: []
tags: [logic, knowledge-representation]
type: concept
first_seen: cs221/15
sources:
  - course: cs221
    lecture: "15"
    timestamps: ["25:12", "25:51", "28:15", "30:45"]
---
# Knowledge Base

A set of formulas, viewed as facts that accumulate over time. Its semantics M(KB) is the set of models that satisfy every formula, i.e. the intersection of their models, which equals the models of their conjunction. Each added fact is a constraint that can only shrink the set of possible worlds.

## Key Points from Sources

- **cs221 Lecture 15**

## Related Concepts

- [[Ask and Tell]] (enables) — The operations that query and update a KB
- [[Entailment]] (prerequisite for) — Relations between a KB and a new formula are defined on M(KB)
