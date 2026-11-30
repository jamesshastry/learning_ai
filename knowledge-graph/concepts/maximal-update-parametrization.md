---
aliases: ["muP"]
tags: [mup, scaling, parametrization, parameterization, hyperparameter-transfer, training]
type: concept
first_seen: cs312/06
sources:
  - course: cs312
    lecture: "06"
    timestamps: ["11:14", "43:25", "46:21"]
  - course: cs312
    lecture: "07"
    timestamps: ["11:53", "12:01", "14:17"]
  - course: cs336
    lecture: "11"
    timestamps: ["15:00"]
  - course: cs336
    lecture: "11"
    timestamps: ["15:00"]
---
# Maximal Update Parametrization

A choice within the abc-parametrization family that sets per-layer output multipliers, init scales and learning rates as powers of width so that activations stay stable and logits still change at constant scale (feature learning). Proposed by Greg Yang and colleagues, and presented here via Everett et al. It gives learning-rate transfer across width and more consistent logit and embedding behavior at every width.

## Key Points from Sources

- **cs312 Lecture 06**
- **cs312 Lecture 07**
- **cs336 Lecture 11**
- **cs336 Lecture 11**

## Related Concepts

- [[ABC Parametrization]] (example of) — One specific point in the abc family
- [[Learning Rate Transfer]] (enables) — Per-layer exponents keep the optimal base learning rate fixed with width
- [[Feature Learning]] (enables) — Sets r=0 so activations change at constant scale
- [[Neural Tangent Kernel]] (contrasts with) — Stable like NTK but nontrivial
- [[Almost muP]] (prerequisite for) — Almost-muP keeps muP everywhere except the readout
- [[Depth-Wise Maximal Update Parametrization]] (prerequisite for) — Depth variant extends the idea to residual depth
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
