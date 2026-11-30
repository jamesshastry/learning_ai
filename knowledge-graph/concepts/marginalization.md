---
aliases: ["marginal probability"]
tags: [probability, foundations]
type: concept
first_seen: cs221/12
sources:
  - course: cs221
    lecture: "12"
    timestamps: ["09:37", "11:41"]
---
# Marginalization

Ignoring a variable by collapsing all assignments that differ only in that variable and adding their probabilities, for example P(S=s) = sum over r of P(S=s, R=r). In einsum notation, the variables missing from the output are summed out.

## Key Points from Sources

- **cs221 Lecture 12**

## Related Concepts

- [[Einsum for Probability Tables]] (uses) — Written as a one-line einsum
- [[Probabilistic Inference]] (part of) — Variables not in query or evidence are marginalized out
