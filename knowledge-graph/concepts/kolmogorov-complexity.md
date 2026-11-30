---
aliases: ["Algorithmic Complexity"]
tags: [complexity-theory, compression]
type: concept
first_seen: cs312/17
sources:
  - course: cs312
    lecture: "17"
    timestamps: []
---
# Kolmogorov Complexity

K(x) is the length of the shortest program for a prefix-free universal Turing machine that outputs x. It is universal up to an additive constant because one machine can simulate another. Distributional complexity K(P) is the shortest program that evaluates P(x).

## Key Points from Sources

- **cs312 Lecture 17**

## Related Concepts

- [[Algorithmic Coding Theorem]] (enables) — Connects K to entropy
- [[Minimum Description Length]] (prerequisite for) — Source of the description-length notion
