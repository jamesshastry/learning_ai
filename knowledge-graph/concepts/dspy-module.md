---
aliases: ["dspy.Module", "DSPy Modules"]
tags: [dspy, workflows, composition]
type: concept
first_seen: cs329z/05
sources:
  - course: cs329z
    lecture: "05"
    timestamps: ["09:50", "20:15", "23:43", "41:35"]
---
# DSPy Module

A callable that composes signatures and ordinary Python logic and specifies the inference strategy, such as dspy.Predict, dspy.ChainOfThought, dspy.BestOfN, dspy.ReAct or dspy.RLM. Custom modules hold sub-modules and implement a forward method (named after PyTorch), which turns a program into a workflow.

## Key Points from Sources

- **cs329z Lecture 05**

## Related Concepts

- [[Signatures]] (uses) — Each module fulfils a signature contract
- [[Chain-of-Thought Prompting]] (uses) — ChainOfThought adds a reasoning output before the answer fields
- [[ReAct]] (composes) — dspy.ReAct is a built-in agent module
- [[Recursive Language Models]] (composes) — dspy.RLM is a built-in long-context module
