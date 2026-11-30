---
aliases: ["meta actions", "macro-actions for reasoning"]
tags: [thinking-models, llm-reasoning]
type: concept
first_seen: cs224r/10
sources:
  - course: cs224r
    lecture: "10"
    timestamps: ["01:08:32", "01:08:52", "01:09:57"]
---
# Macro Actions in Thinking Models

The speaker's crude view that thinking models differ from earlier ones because the base model can emit higher-level steps such as verifying an answer, backtracking, revisiting, and planning. With a much larger token budget, RL over these steps yields long reasoning traces, and models lacking those behaviors do not benefit.

## Key Points from Sources

- **cs224r Lecture 10**

## Related Concepts

- [[Test-Time Compute]] (enables) — Long chains of macro actions use more compute at test time
- [[Group Relative Policy Optimization]] (uses) — Trained with the same policy-gradient family
