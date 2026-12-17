---
aliases: ["DIAYN"]
tags: [exploration, diversity]
type: concept
first_seen: cs312/19
sources:
  - course: cs312
    lecture: "19"
    timestamps: []
---
# Diversity Is All You Need

DIAYN learns diverse skills with no extrinsic reward. For skills Z, actions A, and states S, it wants high H(Z), high H(A | S, Z), and low H(Z | S). A fixed high-entropy skill prior, an entropy bonus, and a learned discriminator supply those terms, so a skill stays identifiable from the states it visits.

## Key Points from Sources

- **cs312 Lecture 19**

## Related Concepts

- [[Entropy]] (uses) — Three entropy targets
- [[Exploration vs Exploitation]] (related to) — Diversity as an auxiliary prediction task
