---
aliases: ["probabilistic programs", "generative program", "Probabilistic Program"]
tags: [probabilistic-models, programming, sampling]
type: concept
first_seen: cs221/12
sources:
  - course: cs221
    lecture: "12"
    timestamps: ["01:04:50", "01:06:15", "01:14:25"]
  - course: cs221
    lecture: "13"
    timestamps: ["10:18", "10:53"]
---
# Probabilistic Programming

Representing a joint distribution as a program that samples each variable given its parents, for example the alarm network in three lines. Once you can sample, you can estimate probabilities of queries by drawing samples.

## Key Points from Sources

- **cs221 Lecture 12**
- **cs221 Lecture 13**

## Related Concepts

- [[Bayesian Network]] (related to) — Alternative way of defining one
- [[Rejection Sampling]] (enables) — Sampling programs allow generic approximate inference
- [[Rejection Sampling]] (prerequisite for) — Rejection sampling repeatedly runs the program
