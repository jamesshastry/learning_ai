---
aliases: ["ensemble scaling", "logit averaging ensemble", "Ensemble of Models"]
tags: [ensembling, generalization, scaling-laws, regularization]
type: concept
first_seen: cs312/16
sources:
  - course: cs312
    lecture: "16"
    timestamps: []
  - course: cs312
    lecture: "18"
    timestamps: []
---
# Model Ensembling

Train K models with different data orders and initializations and average their logits. 300M ensembles follow 0.25/K^1.02 + 3.34, with the same exponent as parameter scaling but a lower asymptote. Composing K to infinity and then N to infinity reaches 3.17 at 200M tokens, and one source of randomness (data or train seed) gives almost all of the benefit.

## Key Points from Sources

- **cs312 Lecture 16**
- **cs312 Lecture 18**

## Related Concepts

- [[Multi-View Data]] (related to) — Proposed explanation for why ensembles win
- [[Dropout]] (contrasts with) — Dropout is a cheap simulation of ensembling
- [[Self-Distillation]] (related to) — Self-distillation does not compose with ensembling
- [[Regularized Parameter Scaling]] (composes) — The two recipes compose to a lower double-limit asymptote
- [[Dropout]] (related to) — Same form of regularization
