---
aliases: ["Context/Prompt Optimization"]
tags: [optimization, prompting]
type: concept
first_seen: cs329z/09
sources:
  - course: cs329z
    lecture: "09"
    timestamps: ["05:25", "06:03", "07:04", "1:19:35"]
---
# Context Optimization

Automatically improving a system's prompts, instructions, and few-shot demonstrations against data and an eval metric, without touching weights. The lecture frames it as last-mile adaptation: capturing intent that is hard to write down, rather than fiddling with exact wording. It is preferred for API-only models, frequent re-optimization, and costly environments.

## Key Points from Sources

- **cs329z Lecture 09**

## Related Concepts

- [[Prompt Optimization]] (related to) — Prompt optimization is the narrower, wording-focused name
- [[GEPA]] (composes) — A current state-of-the-art context optimizer
- [[Supervised Fine-Tuning]] (contrasts with) — Weight optimization is the alternative lever
