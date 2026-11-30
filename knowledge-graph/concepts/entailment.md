---
aliases: ["logical consequence"]
tags: [logic, semantics]
type: concept
first_seen: cs221/15
sources:
  - course: cs221
    lecture: "15"
    timestamps: ["31:41", "33:29", "36:50"]
---
# Entailment

KB entails f when M(KB union {f}) equals M(KB), so f adds no new information and is true in every world consistent with the KB. It is the semantic notion of what follows from a KB. KB contradicts f exactly when KB entails not f.

## Key Points from Sources

- **cs221 Lecture 15**

## Related Concepts

- [[Contradiction]] (related to) — KB contradicts f iff KB entails not f
- [[Contingency]] (contrasts with) — Contingency is the in-between case where models shrink partially
- [[Soundness and Completeness]] (related to) — Soundness and completeness compare derivation with entailment
