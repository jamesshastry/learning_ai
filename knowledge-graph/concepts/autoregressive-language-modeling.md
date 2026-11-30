---
aliases: ["autoregression"]
tags: [language-models, decoding]
type: concept
first_seen: cs221/17
sources:
  - course: cs221
    lecture: "17"
    timestamps: ["13:12", "14:05", "17:05"]
---
# Autoregressive Language Modeling

Generate text one token at a time. The model predicts a distribution at the last position, a token is chosen by greedy argmax or sampling, appended to the input, and the forward pass repeats. It mirrors the chain-rule factorization of the sequence probability.

## Key Points from Sources

- **cs221 Lecture 17**

## Related Concepts

- [[Next-Token Prediction]] (uses) — each step samples from the next-token distribution
- [[Markov Assumption]] (related to) — n-grams truncate the conditioning context
