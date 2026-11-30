---
aliases: ["n-gram LM"]
tags: [language-models, counting]
type: concept
first_seen: cs221/17
sources:
  - course: cs221
    lecture: "17"
    timestamps: ["20:54", "21:57", "22:41"]
---
# N-gram Language Model

A count-based language model that assumes each word depends only on the previous n-1 words. This is a Markov assumption with window n-1 rather than 1. Counting n-grams gives non-zero probabilities where whole-sequence counting gives zero, e.g. P(crashed | stock, market) = 1/2, but the model is only a lookup table.

## Key Points from Sources

- **cs221 Lecture 17**

## Related Concepts

- [[Markov Assumption]] (uses) — window of n-1 words
- [[Chain Rule]] (uses) — approximates the chain-rule expansion
- [[Language Model]] (example of) — a non-neural implementation
