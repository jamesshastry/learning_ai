---
aliases: ["loop transformer"]
tags: [transformers, architecture, reasoning, looping, capacity]
type: concept
first_seen: cme295/09
sources:
  - course: cme295
    lecture: "09"
    timestamps: ["01:06:30", "01:06:59", "01:07:13", "01:07:23", "01:07:44"]
  - course: cs312
    lecture: "15"
    timestamps: []
---
# Looped Transformer

A transformer that uses a given layer several times, mostly in the middle layers where abstract representations form. The assumption that repetition helps is an inductive bias. The slide shows looping a layer four times beating four separate layers on reasoning, while knowledge tasks do worse because fewer parameters are left to encode knowledge. Mixture of recursions asks whether some tokens deserve more loops than others.

## Key Points from Sources

- **cme295 Lecture 09**
- **cs312 Lecture 15**

## Related Concepts

- [[Mixture of Experts]] (contrasts with) — Experts raise capacity, while looping repeats a layer
- [[Transformer Architecture]] (example of) — The building block stays the transformer
- [[Loop Extrapolation]] (related to) — extra passes at test time do not help
- [[Model Growth]] (related to) — untying the shared block recovers dense loss
