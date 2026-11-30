---
aliases: ["Feedback Gradients"]
tags: [reflective-optimization, prompt-optimization]
type: concept
first_seen: cs329z/09
sources:
  - course: cs329z
    lecture: "09"
    timestamps: ["38:03", "38:31", "39:05", "40:12"]
---
# TextGrad

A library and method (Yuksekgonul et al., 2024) that treats a program as a chain of calls. An LLM critiques the final output, and that textual feedback is propagated backward to earlier stages to improve their prompts. The PyTorch terminology is only an analogy; no derivatives are computed.

## Key Points from Sources

- **cs329z Lecture 09**

## Related Concepts

- [[GEPA]] (prerequisite for) — Motivates LLM reflection over program outputs
- [[Prompt Optimization]] (example of) — Updates prompts from textual feedback
