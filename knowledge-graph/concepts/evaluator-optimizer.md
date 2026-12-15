---
aliases: ["Generator-Evaluator Loop", "evaluator optimizer", "LLM-as-judge loop"]
tags: [workflows, design-patterns, evaluation, large-language-models]
type: concept
first_seen: cs329z/06
sources:
  - course: cs329z
    lecture: "06"
    timestamps: ["14:22", "14:43"]
  - course: scientific-computing
    lecture: "117"
    timestamps: ["07:57", "08:11", "08:25"]
---
# Evaluator-Optimizer

A workflow pattern where one LLM generates an output and another evaluates it and gives feedback, looping until the output is accepted. It needs clear, articulable feedback, an evaluator (LLM or external verifier) capable of giving it, and a generator that can improve from it.

## Key Points from Sources

- **cs329z Lecture 06**
- **scientific-computing Lecture 117**

## Related Concepts

- [[Reflexion]] (related to) — Reflexion is an evaluator-optimizer loop across attempts
- [[Archon]] (related to) — Archon's critic and verifier components follow this paradigm
- [[Workflow Orchestration]] (component of) — The last of the workflow patterns before true agents.
- [[Reward Model]] (contrasts with) — Both score outputs, but the evaluator is another LLM rather than a trained scalar reward function.
