---
aliases: ["DSPy Optimizer"]
tags: [optimization, dspy, evaluation]
type: concept
first_seen: cs329z/05
sources:
  - course: cs329z
    lecture: "05"
    timestamps: ["10:02", "26:30", "31:24", "32:25", "35:38"]
---
# Prompt Optimizer

An algorithm that automatically improves a program's prompts (or weights) given a dataset and a metric. In the demo GEPA rolled out many times, reflected on failures with metric feedback, and rewrote the instruction, taking Gemma 3 12B from 55% to 100% on 20 held-out emails. Train/dev/test discipline applies, and a hackable metric can yield strange or bad prompts.

## Key Points from Sources

- **cs329z Lecture 05**

## Related Concepts

- [[Custom Domain Evaluation]] (uses) — Needs a metric and labelled data, which is why evals enable optimization
- [[DSPy]] (component of) — Third core DSPy idea
- [[Signatures]] (uses) — Optimizes the instruction (docstring) of the signature
