---
aliases: ["Input Distribution Shift"]
tags: [theory, generalization]
type: concept
first_seen: cs4756/04
sources:
  - course: cs4756
    lecture: "04"
    timestamps: []
---
# Covariate Shift

A type of distribution shift where the conditional distribution of labels given inputs remains the same (P_train(y|x) = P_test(y|x)) but the marginal input distribution changes (P_train(x) != P_test(x)). Example: a model trained on daytime driving images tested on nighttime images — the meaning of a car is the same but the pixel statistics differ.

## Key Points from Sources

- **cs4756 Lecture 04**

## Related Concepts

- [[Distribution Shift]] (part of) — Covariate shift is one of three canonical types of distribution shift
