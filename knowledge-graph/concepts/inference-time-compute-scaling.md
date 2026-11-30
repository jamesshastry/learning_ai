---
aliases: ["test-time scaling", "inference-time scaling"]
tags: [inference, reasoning, scaling, theory]
type: concept
first_seen: cs329z/02
sources:
  - course: cs329z
    lecture: "02"
    timestamps: ["59:57", "01:00:37", "01:02:07", "01:02:35", "01:03:11"]
  - course: llm-agents-sp25
    lecture: "01"
    timestamps: []
---
# Inference-Time Compute Scaling

Improving accuracy by spending more tokens at inference: chain-of-thought prompting, reasoning LLMs trained to reason at length and self-correct, reasoning-effort settings (GPT-OSS low/medium/high), and repeated sampling. Unlike weight scaling, it is controlled by the user per task. Effort control is trained via token-length penalties (Inkling) or budget-aware rewards with multi-teacher distillation (Kimi K3).

## Key Points from Sources

- **cs329z Lecture 02**
- **llm-agents-sp25 Lecture 01**

## Related Concepts

- [[Chain-of-Thought Prompting]] (uses) — Simplest form of spending more compute at inference
- [[Self-Consistency]] (uses) — Verifier-free way to aggregate samples
- [[Large Reasoning Models]] (related to) — Models trained to reason at length
