---
aliases: []
tags: [language-models, probability]
type: concept
first_seen: cs221/17
sources:
  - course: cs221
    lecture: "17"
    timestamps: ["05:49", "09:00", "15:10"]
---
# Language Model

A model of language, treated as a structured sequence of tokens built from a vocabulary and a grammar. Formally it is a distribution over sequences, factored by the chain rule into next-token conditionals. In practice it is an object that takes a prefix and outputs a probability vector over the vocabulary.

## Key Points from Sources

- **cs221 Lecture 17**

## Related Concepts

- [[Next-Token Prediction]] (uses) — the standard training objective
- [[Large Language Model]] (prerequisite for) — LLMs are the scaled-up industrial version
