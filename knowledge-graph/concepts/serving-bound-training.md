---
aliases: []
tags: [training, infrastructure, optimization]
type: concept
first_seen: cs153/14
sources:
  - course: cs153
    lecture: "14"
    timestamps: ["43:52", "50:10", "50:21", "50:35", "50:44"]
---
# Serving-Bound Training

Training when the real limit is serving real users at a set QPS. Riachi says you should then train a smaller model for longer. If compute for a month is the only limit, you would instead train the biggest model you can on the most data you can.

## Key Points from Sources

- **cs153 Lecture 14**

## Related Concepts

- [[Inference at Scale]] (related to) — The serving limit decides how big the model can be.
- [[Scaling Laws]] (uses) — The right size and training length come from the scaling trend.
- [[Real-Time Interactive World Model]] (prerequisite for) — Real time media needs a model that is servable and usable.
