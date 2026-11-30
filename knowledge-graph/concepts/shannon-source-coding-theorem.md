---
aliases: []
tags: [information-theory, compression]
type: concept
first_seen: cs312/17
sources:
  - course: cs312
    lecture: "17"
    timestamps: []
---
# Shannon Source Coding Theorem

For a distribution P, any prefix-free code has expected length at least H(P), and a code exists within 1 bit of H(P). The optimal strategy gives each symbol a length of about -log p. A prefix-free code implicitly defines a distribution proportional to exp(-length).

## Key Points from Sources

- **cs312 Lecture 17**

## Related Concepts

- [[Algorithmic Coding Theorem]] (prerequisite for) — Gives the lower bound of the algorithmic version
- [[Entropy]] (uses) — Entropy is the optimum
