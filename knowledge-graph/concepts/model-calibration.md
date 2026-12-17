---
aliases: []
tags: [calibration, decision-models, evaluation]
type: concept
first_seen: cme295/09
sources:
  - course: cme295
    lecture: "09"
    timestamps: ["01:02:52", "01:03:10", "01:03:51", "01:04:44"]
---
# Model Calibration

Making sure the probability a model outputs reflects its actual confidence. If a model says 0.8 yes and 0.2 no for many cases, about 80% of those cases should be yes and about 20% should be no. BERT did not have this built in. Temperature could rescale output probabilities to get it, in Afshine's guess about decision models.

## Key Points from Sources

- **cme295 Lecture 09**

## Related Concepts

- [[Decision Model]] (enables) — You can trust the order of magnitude of the probability
