---
aliases: []
tags: [architecture, looping, capacity]
type: concept
first_seen: cs312/15
sources:
  - course: cs312
    lecture: "15"
    timestamps: []
---
# Looped Transformer

A model that reuses one shared block for several passes, getting depth of compute without unique parameters. In the quiz, looping costs about 0.02 NLL per loop (penalties of about 0.04, 0.07 and 0.13 at R = 2, 3 and 6) relative to a unique d8.

## Key Points from Sources

- **cs312 Lecture 15**

## Related Concepts

- [[Loop Extrapolation]] (related to) — extra passes at test time do not help
- [[Model Growth]] (related to) — untying the shared block recovers dense loss
- [[Mixture of Experts]] (contrasts with) — looping costs loss where MoE gains it
