---
aliases: ["Evals (AI)", "LLM Evals", "AI evals"]
tags: [training, optimization, application, evals, ai-product-design, model-quality]
type: concept
first_seen: cs153/03
sources:
  - course: cs153
    lecture: "03"
    timestamps: ["00:00", "26:23", "38:01", "39:50", "40:45"]
  - course: config-2026
    lecture: "04"
    timestamps: ["11:14", "24:45"]
  - course: config-2026
    lecture: "14"
    timestamps: ["05:09", "07:06"]
---
# Custom Evaluations (Evals)

In this talk, an eval means taking human disagreement about quality, distilling it into shared measurable criteria, and using those criteria to systematically steer a product's output. Zilevu presents evals as core research and design work rather than an engineering-only artifact.

## Key Points from Sources

- **cs153 Lecture 03**
- **config-2026 Lecture 04**
- **config-2026 Lecture 14**

## Related Concepts

- [[Taste (in AI Product Development)]] (enables) — Custom evals are the implementation of 'taste' in AI systems.
- [[Agentic Computing]] (part of) — Evals serve as the crucial feedback and quality control loop in agentic systems.
- [[Meta-Prompting]] (enables) — Meta-prompting is used to conduct and interpret custom evaluations.
- [[AI Sycophancy]] (related to) — a key failure mode to eval against
- [[System Prompt]] (related to) — evals shape and check the system-prompt layer
- [[Disagreement as Data]] (uses) — human disagreement is the raw material an eval distills
- [[Intent-Criteria-Measure-Learn Loop]] (part of) — evals are the measurement engine of the continuous loop
- [[LLM Evaluation]] (related to) — the broader practice of measuring model output quality
