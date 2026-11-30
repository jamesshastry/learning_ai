---
aliases: ["Pause Token"]
tags: [architecture, sequence]
type: concept
first_seen: cs312/17
sources:
  - course: cs312
    lecture: "17"
    timestamps: []
---
# Pause Tokens

Placeholder tokens inserted into a sequence to give the model extra computation, increasing runtime along the sequence dimension. Qualitatively like looping, with initial experiments by Goyal et al. 2024. Use in pre-training is an open research problem.

## Key Points from Sources

- **cs312 Lecture 17**

## Related Concepts

- [[Chain-of-Thought Prompting]] (related to) — CoT lets the model choose which tokens to spend
- [[Layer Looping]] (related to) — Similar effect on runtime
