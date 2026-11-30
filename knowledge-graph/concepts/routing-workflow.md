---
aliases: ["LLM routing pattern"]
tags: [workflows, design-patterns, cost]
type: concept
first_seen: cs329z/06
sources:
  - course: cs329z
    lecture: "06"
    timestamps: ["09:16", "10:06"]
---
# Routing Workflow

A workflow pattern in which an LLM classifies the input and dispatches it to a downstream model, specialized model, prompt, or workflow, acting like a switch statement. It helps when categories need different handling and saves cost and time by sending easy cases to small models. Example: a difficulty classifier sends easy math to a ~3B model and frontier problems to a frontier model.

## Key Points from Sources

- **cs329z Lecture 06**

## Related Concepts

- [[Parallelization]] (contrasts with) — In routing an LLM chooses the branch, in parallelization the program always branches
