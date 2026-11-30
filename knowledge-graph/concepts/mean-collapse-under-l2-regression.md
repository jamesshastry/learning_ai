---
aliases: []
tags: [imitation-learning, failure-mode]
type: concept
first_seen: cs224r/02
sources:
  - course: cs224r
    lecture: "02"
    timestamps: ["08:22", "10:05", "13:05"]
---
# Mean Collapse under L2 Regression

Training a deterministic policy with squared error on multimodal demonstrations makes it predict the conditional mean action. In the driving example, going straight and merging left average to a steering command between the lanes. That action has very low probability under the data.

## Key Points from Sources

- **cs224r Lecture 02**

## Related Concepts

- [[Multimodal Action Distribution]] (related to) — Triggered by multimodal expert data
- [[Distribution Expressivity]] (contrasts with) — Expressive output distributions avoid it
