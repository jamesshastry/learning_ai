---
aliases: ["SAM"]
tags: [optimization, generalization, sharpness]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: []
  - course: cs312
    lecture: "17"
    timestamps: []
---
# Sharpness-Aware Minimization

An optimizer that minimizes the worst-case loss in a bounded neighborhood, $\max_{\|\epsilon\|\le\rho}L(w+\epsilon)$, estimating the adversarial perturbation with a gradient step at extra compute cost. It helps most with label noise and small batches, and the sharpness it optimizes depends on batch size.

## Key Points from Sources

- **cs312 Lecture 09**
- **cs312 Lecture 17**

## Related Concepts

- [[Flat Minima Hypothesis]] (uses) — Operationalizes seeking flat regions
- [[Catastrophic Forgetting]] (related to) — Sharpness-aware pretraining mitigates forgetting in fine-tuning
- [[Sharpness]] (uses) — Reduces it directly
