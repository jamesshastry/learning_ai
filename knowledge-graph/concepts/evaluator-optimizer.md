---
aliases: ["evaluator optimizer", "LLM-as-judge loop"]
tags: [workflows, evaluation, large-language-models]
type: concept
first_seen: scientific-computing/117
sources:
  - course: scientific-computing
    lecture: "117"
    timestamps: ["07:57", "08:11", "08:25"]
---
# Evaluator-Optimizer

A workflow in which one LLM proposes a solution and a second, different LLM evaluates it and rejects or accepts it; rejection triggers a re-query, which yields a new answer because of the probabilistic nature of transformers and attention heads.

## Key Points from Sources

- **scientific-computing Lecture 117**

## Related Concepts

- [[Temporal Workflow]] (component of) — The last of the workflow patterns before true agents.
- [[Reward Model]] (contrasts with) — Both score outputs, but the evaluator is another LLM rather than a trained scalar reward function.
