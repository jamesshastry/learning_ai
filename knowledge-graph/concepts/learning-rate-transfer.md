---
aliases: ["hyperparameter transfer across width", "LR transfer"]
tags: [mup, hyperparameters, scaling, hyperparameter-transfer, width-scaling, training]
type: concept
first_seen: cs312/06
sources:
  - course: cs312
    lecture: "06"
    timestamps: ["43:39", "44:50", "45:48"]
  - course: cs312
    lecture: "07"
    timestamps: ["13:37", "13:44", "16:40"]
  - course: cs336
    lecture: "11"
    timestamps: ["15:00"]
---
# Learning Rate Transfer

Under muP the optimal base learning rate stays the same as width grows, so one can tune small and reuse at large scale. Everett et al. show this over a huge width range, and that per-layer learning rates beat a single global one even though muP is not always best.

## Key Points from Sources

- **cs312 Lecture 06**
- **cs312 Lecture 07**
- **cs336 Lecture 11**

## Related Concepts

- [[Maximal Update Parametrization]] (enables) — Result of respecting the exponents
- [[Maximal Update Parametrization]] (uses) — muP makes direct transfer work
- [[Almost muP]] (related to) — Small penalty despite non-muP readout
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
