---
aliases: ["Weaver Verifier Ensemble"]
tags: [verification, ensembling, weak-supervision]
type: concept
first_seen: cs329a/03
sources:
  - course: cs329a
    lecture: "03"
    timestamps: ["51:40", "55:43", "01:02:35"]
---
# Weaver

A Stanford method that shrinks the generation-verification gap by combining many weak verifiers (reward models and LLM judges) with weak supervision. It scores and normalizes outputs, filters poor verifiers, estimates per-verifier accuracy from about 1% labeled data, then weights and selects. It lifts an 8B generator to roughly 70B-class accuracy.

## Key Points from Sources

- **cs329a Lecture 03**

## Related Concepts

- [[Weak Supervision]] (uses) — Estimates verifier accuracies without many labels
- [[LLM-as-Judge]] (uses) — Judges are part of the verifier pool
- [[Distilled Verifier]] (enables) — Distilled into a small model for cheap inference
- [[Generation-Verification Gap]] (related to) — Aims to shrink this gap
