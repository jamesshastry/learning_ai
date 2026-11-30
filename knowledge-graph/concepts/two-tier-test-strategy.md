---
aliases: ["Public and Private Tests"]
tags: [code-generation, reinforcement-learning, evaluation]
type: concept
first_seen: cs329a/04
sources:
  - course: cs329a
    lecture: "04"
    timestamps: ["31:38", "32:02", "41:51"]
---
# Two-Tier Test Strategy

Split a problem's tests into a small public set that supplies immediate feedback during iterative generation and a hidden private set that determines the final reward. Keeping private tests out of the generation loop stops the model from memorizing test outputs and keeps training signal on held-out tests.

## Key Points from Sources

- **cs329a Lecture 04**

## Related Concepts

- [[RLEF]] (component of) — One of the two main innovations of the paper
- [[Execution Feedback]] (uses) — Public test results are the inference-time feedback
