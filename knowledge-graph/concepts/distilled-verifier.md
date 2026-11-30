---
aliases: ["Distilled Weaver"]
tags: [distillation, efficiency, verification]
type: concept
first_seen: cs329a/03
sources:
  - course: cs329a
    lecture: "03"
    timestamps: ["01:04:47", "01:05:15", "01:05:52"]
---
# Distilled Verifier

A small model, around 400M parameters, trained to reproduce the scores of a large verifier ensemble such as Weaver. It keeps about 97% of the accuracy while using over 99% less test-time compute, avoiding running many judges and reward models for every sample. Checkpoints are open source.

## Key Points from Sources

- **cs329a Lecture 03**

## Related Concepts

- [[Weaver]] (uses) — Student of the Weaver ensemble
- [[Distillation]] (example of) — Distillation applied to a verifier ensemble
