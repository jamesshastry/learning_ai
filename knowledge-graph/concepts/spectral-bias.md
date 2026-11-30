---
aliases: ["Frequency Principle", "Low Frequency Bias"]
tags: [generalization, theory]
type: concept
first_seen: cs312/14
sources:
  - course: cs312
    lecture: "14"
    timestamps: []
---
# Spectral Bias

In a mixture of frequencies, deep networks learn the low-frequency components first. High frequencies need many regions or large weights, while init has few regions and gradient descent grows weights slowly.

## Key Points from Sources

- **cs312 Lecture 14**

## Related Concepts

- [[Linear Regions of ReLU Networks]] (related to) — Few regions at init limit high-frequency fits
- [[Sawtooth Construction]] (related to) — Sawtooth is a high-frequency function that is hard to learn
