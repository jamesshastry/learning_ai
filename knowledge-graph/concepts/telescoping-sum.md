---
aliases: []
tags: [proof-technique, advantage-estimation]
type: concept
first_seen: cs234/07
sources:
  - course: cs234
    lecture: "07"
    timestamps: ["11:45", "12:04"]
---
# Telescoping Sum

A sum in which intermediate terms cancel pairwise, leaving only the first and last terms. Writing the k-step advantage as a sum of discounted TD errors, the bootstrapped value terms cancel and what is left is the discounted rewards plus the final bootstrap. The technique appears in many RL proofs.

## Key Points from Sources

- **cs234 Lecture 07**

## Related Concepts

- [[N-Step Return]] (related to) — Explains why k-step advantages equal sums of deltas
- [[TD Error]] (uses) — The deltas are what telescope
