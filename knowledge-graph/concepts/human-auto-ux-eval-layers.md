---
aliases: ["three eval layers"]
tags: [evals, framework]
type: concept
first_seen: config-2026/14
sources:
  - course: config-2026
    lecture: "14"
    timestamps: ["11:13"]
---
# Human-Auto-UX Eval Layers

The three layers where the eval loop runs. Human evals give ground truth from expert graders, auto evals scale the calibrated rubric with an LLM, and UX evals observe real users in context. Each covers a blind spot of the others.

## Key Points from Sources

- **config-2026 Lecture 14**

## Related Concepts

- [[Expert Human Evals]] (composes) — first layer
- [[LLM-as-Judge]] (composes) — second layer (auto evals)
- [[UX Evals]] (composes) — third layer
