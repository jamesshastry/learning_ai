---
aliases: ["token in token out"]
tags: [training, tokenization, stability]
type: concept
first_seen: cmu-agents-f26/12
sources:
  - course: cmu-agents-f26
    lecture: "12"
    timestamps: ["43:36", "46:56"]
---
# Token-In Token-Out

Passing the exact tokens from inference to the trainer instead of passing strings and retokenizing them.

## Key Points from Sources

- **cmu-agents-f26 Lecture 12**

## Related Concepts

- [[On-Policy Reinforcement Learning]] (enables) — The trainer updates the same tokens that inference sampled.
