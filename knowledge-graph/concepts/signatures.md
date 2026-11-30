---
aliases: ["DSPy Signature", "DSPy Signatures", "Module Declarations"]
tags: [dspy, structured-output, frameworks, framework, programming, abstraction]
type: concept
first_seen: cs329z/05
sources:
  - course: cs329z
    lecture: "05"
    timestamps: ["09:32", "13:55", "16:06", "18:19"]
  - course: llm-agents-f24
    lecture: "05"
    timestamps: ["17:10", "18:00", "23:47"]
---
# Signatures

Strict declarations of the inputs and outputs of a language-model call, written as a string such as "message -> response" or as a class with typed fields (Literal, float, datetime, optional). A class docstring acts as the system prompt, and field names, types and descriptions are all the model knows about each slot.

## Key Points from Sources

- **cs329z Lecture 05**
- **llm-agents-f24 Lecture 05**

## Related Concepts

- [[DSPy Adapter]] (uses) — Adapters compile the signature into a prompt and parse the output
- [[DSPy Module]] (prerequisite for) — A module specifies how a signature contract is fulfilled
- [[DSPy]] (component of) — First of DSPy's three core ideas
- [[DSPy]] (part of) — Signatures are the core abstraction unit in DSPy programs.
- [[Prompt Optimization]] (target of) — Optimizers learn prompts that implement signature behavior.
