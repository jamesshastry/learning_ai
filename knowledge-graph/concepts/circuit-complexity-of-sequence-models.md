---
aliases: ["Transformer Complexity Classes", "TC0 Expressivity"]
tags: [theory, sequence-models]
type: concept
first_seen: cs312/14
sources:
  - course: cs312
    lecture: "14"
    timestamps: []
---
# Circuit Complexity of Sequence Models

A hierarchy placing sequence models in complexity classes. Constant-precision transformers are in AC0 and cannot do parity. Fixed-depth transformers and SSMs are in TC0, doing parity but not S5 or general automata, if TC0 differs from NC1. Growing depth, nonlinear RNNs and poly(n) steps reach finite automata and up to P.

## Key Points from Sources

- **cs312 Lecture 14**

## Related Concepts

- [[Transformer Shortcuts to Automata]] (related to) — Constructive side of the same story
- [[Chain-of-Thought Prompting]] (related to) — Extra steps move up the hierarchy
