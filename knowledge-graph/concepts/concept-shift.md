---
aliases: ["Concept Drift", "Label Shift (rule change)"]
tags: [theory, generalization]
type: concept
first_seen: cs4756/04
sources:
  - course: cs4756
    lecture: "04"
    timestamps: []
---
# Concept Shift

A type of distribution shift where the mapping from inputs to labels changes (P_train(y|x) != P_test(y|x)) while the input distribution remains the same (P_train(x) = P_test(x)). Example: the same car model may mean "fast" in one context and "family-safe" in another. The most challenging shift type because the learned function itself is invalidated.

## Key Points from Sources

- **cs4756 Lecture 04**

## Related Concepts

- [[Distribution Shift]] (part of) — Concept shift is the most severe of the three distribution shift types
