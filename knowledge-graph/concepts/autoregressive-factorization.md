---
aliases: ["Autoregressive Language Model"]
tags: [language-models, objective]
type: concept
first_seen: cs312/01
sources:
  - course: cs312
    lecture: "01"
    timestamps: ["44:22", "44:32"]
---
# Autoregressive Factorization

Representing the likelihood of a sequence as a product of per-token conditionals, $Q_\theta(x) = \prod_i Q_\theta(x_i \mid x_{<i})$. This lets the model score full sequences, and the loss is normalized per token.

## Key Points from Sources

- **cs312 Lecture 01**

## Related Concepts

- [[Cross-Entropy Loss]] (prerequisite for) — The loss is computed over these conditional likelihoods
- [[Pre-training]] (component of) — The default model and objective
