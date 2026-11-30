---
aliases: ["Shortcuts to Automata", "Low-Depth Automata Shortcuts"]
tags: [transformers, sequence-models, theory]
type: concept
first_seen: cs312/14
sources:
  - course: cs312
    lecture: "14"
    timestamps: []
---
# Transformer Shortcuts to Automata

Transformers can simulate finite-state automata with depth far below sequence length by grouping matrix products into a tree via associativity. On T=100 sequences across 19 semiautomata they reach about 99% in-distribution accuracy, but the shortcuts fail beyond the training length, unlike recurrent models.

## Key Points from Sources

- **cs312 Lecture 14**

## Related Concepts

- [[Circuit Complexity of Sequence Models]] (related to) — Formal limits on such shortcuts
- [[Chain-of-Thought Prompting]] (contrasts with) — Shortcuts use depth, CoT uses extra tokens
