---
aliases: []
tags: [tool-use, agents, tools, self-supervised, fine-tuning]
type: concept
first_seen: cs329z/01
sources:
  - course: cs329z
    lecture: "01"
    timestamps: ["47:09", "48:05", "48:14"]
  - course: cs329z
    lecture: "04"
    timestamps: ["31:49", "36:09", "39:49", "43:12"]
---
# Toolformer

A method (Schick et al., 2023) that teaches an LM to decide which API to call, when, with what arguments, and how to use the result. It samples candidate calls at likely positions, executes them, and keeps only calls that lower the weighted cross-entropy loss on the following tokens, then finetunes GPT-J (6B) on the augmented text. It used five tools: QA, calculator, search, translation and calendar.

## Key Points from Sources

- **cs329z Lecture 01**
- **cs329z Lecture 04**

## Related Concepts

- [[Gorilla]] (prerequisite for) — Gorilla scales tool learning to many more APIs
- [[Function Calling]] (example of) — First system to learn tool use self-supervised
- [[ToolkenGPT]] (related to) — Both trigger tools inside token generation
- [[Gorilla]] (contrasts with) — Loss-filtered self-supervision versus GPT-4 synthetic instructions
