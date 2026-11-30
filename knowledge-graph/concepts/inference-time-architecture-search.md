---
aliases: ["ITAS"]
tags: [optimization, inference]
type: concept
first_seen: cs329a/02
sources:
  - course: cs329a
    lecture: "02"
    timestamps: ["47:29", "59:39", "01:00:57"]
---
# Inference-Time Architecture Search

The Archon optimizer that selects which models and inference-time operations to stack, in what layers, to maximize accuracy per inference-call budget. It uses a constrained search space (generator first, critic before ranker or fuser, unit-test generator followed by evaluator) and is more sample-efficient than greedy or random search.

## Key Points from Sources

- **cs329a Lecture 02**

## Related Concepts

- [[Bayesian Optimization]] (uses) — Search algorithm
- [[Archon]] (component of) — The optimizer of the framework
