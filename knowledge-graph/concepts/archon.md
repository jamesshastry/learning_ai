---
aliases: ["Archon Framework", "Archon architecture search"]
tags: [inference, architecture, systems, workflows, inference-time-scaling, architecture-search]
type: concept
first_seen: cs329a/02
sources:
  - course: cs329a
    lecture: "02"
    timestamps: ["45:43", "56:26", "01:02:45"]
  - course: cs329z
    lecture: "06"
    timestamps: ["25:11", "26:24", "32:50"]
---
# Archon

An architecture search framework for inference-time techniques. Given target benchmarks, an inference budget and a pool of LLMs, it uses Bayesian search over combinations of building blocks (generator, fuser, critic, ranker, verifier, unit test generator/evaluator) and outputs a workflow architecture. With larger token budgets its discovered math pipelines outperformed o1.

## Key Points from Sources

- **cs329a Lecture 02**
- **cs329z Lecture 06**

## Related Concepts

- [[Inference-Time Architecture Search]] (uses) — ITAS is its optimizer
- [[LLM Fusion]] (uses) — Key operation in found architectures
- [[Bayesian Optimization]] (uses) — Configures the architecture search
- [[Evaluator-Optimizer]] (uses) — Critic and verifier blocks implement feedback loops
- [[Parallelization]] (uses) — Samples many candidates from several generators
