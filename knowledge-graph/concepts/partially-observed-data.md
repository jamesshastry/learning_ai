---
aliases: ["hidden variables"]
tags: [learning, latent-variables]
type: concept
first_seen: cs221/14
sources:
  - course: cs221
    lecture: "14"
    timestamps: ["01:05:05", "01:06:46", "01:07:44"]
---
# Partially Observed Data

A learning setting where some variables are missing from the training examples, so counts cannot be taken directly. The objective becomes maximizing the likelihood of the observed variables, marginalizing out the hidden ones. Contrasted with the fully observed (supervised) setting.

## Key Points from Sources

- **cs221 Lecture 14**

## Related Concepts

- [[Expectation-Maximization]] (enables) — EM is the algorithm used to learn in this setting
- [[Count and Normalize]] (contrasts with) — Cannot count what is not observed
