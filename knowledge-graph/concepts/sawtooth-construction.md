---
aliases: ["Folding Construction", "Sawtooth Function"]
tags: [theory, depth]
type: concept
first_seen: cs312/14
sources:
  - course: cs312
    lecture: "14"
    timestamps: []
---
# Sawtooth Construction

Two ReLU layers implement the fold f(z)=min(2z,2-2z) on [0,1]. Composing it k times gives 2^k linear pieces with O(k) units, which a shallow net can only match with 2^k units. It is brittle: slope 2 per layer amplifies noise by 2^(k-j), so noise must stay below about 2^-k.

## Key Points from Sources

- **cs312 Lecture 14**

## Related Concepts

- [[Depth Separation]] (component of) — Core of Telgarsky's proof
- [[Linear Regions of ReLU Networks]] (related to) — Hanin and Rolnick show typical nets do not reach this count
