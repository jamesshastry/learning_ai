---
aliases: ["Genetic Pareto Prompt Evolution", "Genetic-Pareto"]
tags: [prompt-optimization, evolutionary, pareto]
type: concept
first_seen: cs329z/09
sources:
  - course: cs329z
    lecture: "09"
    timestamps: ["40:20", "41:32", "43:00", "43:54", "49:51", "1:19:14"]
---
# GEPA

A reflective prompt optimizer (Agrawal et al., 2026). It keeps a pool of candidate prompts, retains only the per-task Pareto frontier, and produces new candidates by reflective prompt mutation (an LLM reads rollouts and feedback) or system-aware merge (combining module prompts from two frontier candidates). It is more sample-efficient than GRPO and still widely used.

## Key Points from Sources

- **cs329z Lecture 09**

## Related Concepts

- [[Pareto Frontier Optimization]] (uses) — Filters candidates to those not dominated across dev tasks
- [[Genetic Algorithm]] (uses) — Evolutionary mutation and merge operators
- [[Group Relative Policy Optimization]] (contrasts with) — Learns faster per rollout than GRPO
- [[DSPy]] (part of) — Built into DSPy
